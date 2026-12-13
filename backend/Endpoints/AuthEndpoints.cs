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
}
