using Microsoft.AspNetCore.Http.HttpResults;
using PortfolioApi.Dtos;
using PortfolioApi.Services;

namespace PortfolioApi.Endpoints;

public static class PublicEndpoints
{
    public static IEndpointRouteBuilder MapPublicEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api")
            .WithTags("Public");

        group.MapGet("/health", () => TypedResults.Ok(new HealthResponse("ok", DateTimeOffset.UtcNow)))
            .WithName("GetHealth")
            .WithSummary("État de l'API")
            .WithDescription("Retourne le statut de l'API et l'heure du serveur au format ISO 8601.")
            .Produces<HealthResponse>(StatusCodes.Status200OK)
            .ProducesProblem(StatusCodes.Status500InternalServerError);

        group.MapGet("/content/{lang}", GetContent)
            .WithName("GetPublicContent")
            .WithSummary("Contenu public d'une langue")
            .WithDescription("Retourne le contenu complet du portfolio pour la langue demandée (fr ou en).")
            .Produces<ContentResponse>(StatusCodes.Status200OK)
            .ProducesProblem(StatusCodes.Status404NotFound);

        group.MapGet("/settings", GetSettings)
            .WithName("GetPublicSettings")
            .WithSummary("Réglages publics du site")
            .WithDescription("Retourne le design actif, la langue par défaut et le titre du site.")
            .Produces<SettingsResponse>(StatusCodes.Status200OK)
            .ProducesProblem(StatusCodes.Status500InternalServerError);

        group.MapPost("/messages", CreateMessage)
            .WithName("CreatePublicMessage")
            .WithSummary("Envoi d'un message de contact")
            .WithDescription("Enregistre un message du formulaire de contact avec le statut « new ».")
            .Accepts<CreateMessageRequest>("application/json")
            .Produces<CreateMessageResponse>(StatusCodes.Status201Created)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status500InternalServerError);

        return app;
    }

    private static async Task<Results<Ok<ContentResponse>, ProblemHttpResult>> GetContent(
        string lang,
        IContentService content,
        CancellationToken cancellationToken)
    {
        var response = await content.GetAsync(lang, cancellationToken);

        if (response is null)
        {
            return TypedResults.Problem(
                statusCode: StatusCodes.Status404NotFound,
                title: "Langue inconnue",
                detail: $"La langue « {lang} » n'est pas prise en charge. Langues valides : fr, en.");
        }

        return TypedResults.Ok(response);
    }

    private static async Task<Ok<SettingsResponse>> GetSettings(
        ISettingsService settings,
        CancellationToken cancellationToken) =>
        TypedResults.Ok(await settings.GetAsync(cancellationToken));

    private static async Task<Results<Created<CreateMessageResponse>, ValidationProblem>> CreateMessage(
        CreateMessageRequest request,
        IMessageService messages,
        CancellationToken cancellationToken)
    {
        var errors = ModelValidation.Validate(request);
        if (errors is not null)
        {
            return TypedResults.ValidationProblem(errors);
        }

        var created = await messages.CreateAsync(request, cancellationToken);
        return TypedResults.Created($"/api/admin/messages/{created.Id}", created);
    }
}
