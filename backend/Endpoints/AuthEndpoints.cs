using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using PortfolioApi.Data;
using PortfolioApi.Dtos;
using PortfolioApi.Services;

namespace PortfolioApi.Endpoints;

public static class AuthEndpoints
{
    public static IEndpointRouteBuilder MapAuthEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/auth")
            .WithTags("Authentification");

        group.MapPost("/login", Login)
            .WithName("LoginAdmin")
            .WithSummary("Connexion administrateur")
            .WithDescription("Vérifie les identifiants et retourne un jeton JWT Bearer.")
            .Accepts<LoginRequest>("application/json")
            .Produces<LoginResponse>(StatusCodes.Status200OK)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized);

        group.MapPost("/forgot-password", ForgotPassword)
            .WithName("ForgotPassword")
            .WithSummary("Demande de réinitialisation de mot de passe")
            .WithDescription("Envoie un lien de réinitialisation par e-mail si le compte existe.")
            .Accepts<ForgotPasswordRequest>("application/json")
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .RequireRateLimiting("auth");

        group.MapPost("/reset-password", ResetPassword)
            .WithName("ResetPassword")
            .WithSummary("Réinitialise le mot de passe")
            .WithDescription("Valide le jeton et définit le nouveau mot de passe.")
            .Accepts<ResetPasswordRequest>("application/json")
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status400BadRequest);

        return app;
    }

    private static async Task<Results<Ok<LoginResponse>, ValidationProblem, ProblemHttpResult>> Login(
        LoginRequest request,
        PortfolioDbContext db,
        IPasswordHasher hasher,
        ITokenService tokens,
        CancellationToken cancellationToken)
    {
        var errors = ModelValidation.Validate(request);
        if (errors is not null)
        {
            return TypedResults.ValidationProblem(errors);
        }

        var email = request.Email!.Trim().ToLowerInvariant();

        var user = await db.AdminUsers
            .AsNoTracking()
            .FirstOrDefaultAsync(candidate => candidate.Email == email, cancellationToken);

        if (user is null || !hasher.Verify(request.Password!, user.PasswordHash, user.PasswordSalt))
        {
            return TypedResults.Problem(
                statusCode: StatusCodes.Status401Unauthorized,
                title: "Identifiants invalides",
                detail: "Email ou mot de passe incorrect.");
        }

        var token = tokens.Create(user);

        return TypedResults.Ok(new LoginResponse(
            token.Token,
            token.ExpiresAt,
            new AuthUser(user.Email, user.DisplayName)));
    }

    private static async Task<Results<NoContent, ValidationProblem, ProblemHttpResult>> ForgotPassword(
        ForgotPasswordRequest request,
        PortfolioDbContext db,
        IEmailService email,
        CancellationToken cancellationToken)
    {
        var errors = ModelValidation.Validate(request);
        if (errors is not null)
        {
            return TypedResults.ValidationProblem(errors);
        }

        var emailAddr = request.Email!.Trim().ToLowerInvariant();
        var user = await db.AdminUsers.FirstOrDefaultAsync(u => u.Email == emailAddr, cancellationToken);

        // Toujours retourner 204 pour ne pas révéler l'existence du compte.
        if (user is null)
        {
            return TypedResults.NoContent();
        }

        var token = Convert.ToBase64String(Guid.NewGuid().ToByteArray())
            .Replace("+", "-").Replace("/", "_").TrimEnd('=');
        user.ResetToken = token;
        user.ResetTokenExpiresAt = DateTimeOffset.UtcNow.AddHours(1);
        await db.SaveChangesAsync(cancellationToken);

        var resetUrl = $"http://localhost:5174/reset-password?token={token}";
        await email.SendAsync(
            user.Email,
            "Réinitialisation de votre mot de passe",
            $"Bonjour {user.DisplayName},\n\nCliquez sur le lien suivant pour réinitialiser votre mot de passe :\n{resetUrl}\n\nCe lien expire dans 1 heure.\n\nSi vous n'avez pas demandé cette réinitialisation, ignorez cet e-mail.",
            cancellationToken);

        return TypedResults.NoContent();
    }

    private static async Task<Results<NoContent, ValidationProblem, ProblemHttpResult>> ResetPassword(
        ResetPasswordRequest request,
        PortfolioDbContext db,
        IPasswordHasher hasher,
        CancellationToken cancellationToken)
    {
        var errors = ModelValidation.Validate(request);
        if (errors is not null)
        {
            return TypedResults.ValidationProblem(errors);
        }

        var user = await db.AdminUsers
            .FirstOrDefaultAsync(u => u.ResetToken == request.Token, cancellationToken);

        if (user is null || user.ResetTokenExpiresAt is null || user.ResetTokenExpiresAt < DateTimeOffset.UtcNow)
        {
            return TypedResults.Problem(
                statusCode: StatusCodes.Status400BadRequest,
                title: "Jeton invalide",
                detail: "Le jeton de réinitialisation est invalide ou expiré.");
        }

        var (hash, salt) = hasher.Hash(request.NewPassword!);
        user.PasswordHash = hash;
        user.PasswordSalt = salt;
        user.ResetToken = null;
        user.ResetTokenExpiresAt = null;

        await db.SaveChangesAsync(cancellationToken);
        return TypedResults.NoContent();
    }
}
