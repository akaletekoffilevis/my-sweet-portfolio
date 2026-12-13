using Microsoft.AspNetCore.Http.HttpResults;
using PortfolioApi.Dtos;
using PortfolioApi.Models;
using PortfolioApi.Services;

namespace PortfolioApi.Endpoints;

public static class AdminEndpoints
{
    public static IEndpointRouteBuilder MapAdminEndpoints(this IEndpointRouteBuilder app)
    {
        var admin = app.MapGroup("/api/admin")
            .WithTags("Admin")
            .RequireAuthorization();

        admin.MapGet("/content/{lang}", GetContent)
            .WithName("AdminGetContent")
            .WithSummary("Contenu administrable d'une langue")
            .WithDescription("Identique au contenu public, accessible avec un jeton administrateur.")
            .Produces<ContentResponse>(StatusCodes.Status200OK)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);

        admin.MapPut("/content/{lang}", PutContent)
            .WithName("AdminUpdateContent")
            .WithSummary("Remplace le contenu d'une langue")
            .WithDescription("Valide la structure (profile, skills, projects, certifications, services, timeline, method, softSkills, ui, testimonials, posts) puis remplace le document de la langue.")
            .Accepts<ContentPayload>("application/json")
            .Produces<ContentResponse>(StatusCodes.Status200OK)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);

        admin.MapPut("/settings", UpdateSettings)
            .WithName("AdminUpdateSettings")
            .WithSummary("Met à jour les réglages du site")
            .WithDescription("Modifie le design actif (editorial/playful), la langue par défaut (fr/en) et le titre du site.")
            .Accepts<UpdateSettingsRequest>("application/json")
            .Produces<SettingsResponse>(StatusCodes.Status200OK)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized);

        var messages = admin.MapGroup("/messages")
            .WithTags("Admin · Messages");

        messages.MapGet("", ListMessages)
            .WithName("AdminListMessages")
            .WithSummary("Liste paginée des messages")
            .WithDescription("Filtre éventuellement par statut (new, read, archived) et pagine les résultats (page >= 1, pageSize 1-100).")
            .Produces<PagedMessages>(StatusCodes.Status200OK)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized);

        messages.MapPatch("/{id:guid}", UpdateMessageStatus)
            .WithName("AdminUpdateMessageStatus")
            .WithSummary("Change le statut d'un message")
            .WithDescription("Passe un message à « new », « read » ou « archived ».")
            .Accepts<UpdateMessageStatusRequest>("application/json")
            .Produces<MessageItem>(StatusCodes.Status200OK)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);

        messages.MapDelete("/{id:guid}", DeleteMessage)
            .WithName("AdminDeleteMessage")
            .WithSummary("Supprime un message")
            .WithDescription("Supprime définitivement un message. Retourne 404 s'il n'existe pas.")
            .Produces(StatusCodes.Status204NoContent)
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);

        messages.MapPost("/{id:guid}/reply", ReplyMessage)
            .WithName("AdminReplyMessage")
            .WithSummary("Répond à un message par e-mail")
            .WithDescription("Envoie un e-mail de réponse à l'expéditeur du message. Nécessite la configuration SMTP.")
            .Accepts<ReplyMessageRequest>("application/json")
            .Produces(StatusCodes.Status204NoContent)
            .ProducesValidationProblem()
            .ProducesProblem(StatusCodes.Status401Unauthorized)
            .ProducesProblem(StatusCodes.Status404NotFound);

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

    private static async Task<Results<Ok<ContentResponse>, ValidationProblem, ProblemHttpResult>> PutContent(
        string lang,
        System.Text.Json.JsonElement payload,
        IContentService content,
        ILoggerFactory loggerFactory,
        CancellationToken cancellationToken)
    {
        if (Languages.Normalize(lang) is null)
        {
            return TypedResults.Problem(
                statusCode: StatusCodes.Status404NotFound,
                title: "Langue inconnue",
                detail: $"La langue « {lang} » n'est pas prise en charge. Langues valides : fr, en.");
        }

        var errors = ContentValidator.Validate(payload);
        if (errors.Count > 0)
        {
            return TypedResults.ValidationProblem(errors);
        }

        var updated = await content.ReplaceAsync(lang, payload, cancellationToken);
        if (updated is null)
        {
            return TypedResults.Problem(
                statusCode: StatusCodes.Status404NotFound,
                title: "Contenu introuvable",
                detail: $"Aucun contenu n'est stocké pour la langue « {lang} ».");
        }

        loggerFactory.CreateLogger("PortfolioApi.Endpoints.AdminEndpoints")
            .LogInformation("Contenu {Lang} remplacé par l'administrateur.", lang);

        return TypedResults.Ok(updated);
    }

    private static async Task<Results<Ok<SettingsResponse>, ValidationProblem>> UpdateSettings(
        UpdateSettingsRequest request,
        ISettingsService settings,
        CancellationToken cancellationToken)
    {
        var errors = ModelValidation.Validate(request);
        if (errors is not null)
        {
            return TypedResults.ValidationProblem(errors);
        }

        var updated = await settings.UpdateAsync(
            request.ActiveDesign!,
            request.DefaultLang!,
            request.SiteTitle!,
            cancellationToken);

        return TypedResults.Ok(updated);
    }

    private static async Task<Results<Ok<PagedMessages>, ValidationProblem>> ListMessages(
        string? status,
        int? page,
        int? pageSize,
        IMessageService messages,
        CancellationToken cancellationToken)
    {
        if (!string.IsNullOrWhiteSpace(status) && !MessageStatuses.IsValid(status))
        {
            return TypedResults.ValidationProblem(new Dictionary<string, string[]>
            {
                ["status"] = ["Le statut doit être « new », « read » ou « archived »."]
            });
        }

        var result = await messages.ListAsync(
            status,
            page ?? 1,
            pageSize ?? 20,
            cancellationToken);

        return TypedResults.Ok(result);
    }

    private static async Task<Results<Ok<MessageItem>, ValidationProblem, ProblemHttpResult>> UpdateMessageStatus(
        Guid id,
        UpdateMessageStatusRequest request,
        IMessageService messages,
        CancellationToken cancellationToken)
    {
        var errors = ModelValidation.Validate(request);
        if (errors is not null)
        {
            return TypedResults.ValidationProblem(errors);
        }

        var updated = await messages.UpdateStatusAsync(id, request.Status!, cancellationToken);
        if (updated is null)
        {
            return TypedResults.Problem(
                statusCode: StatusCodes.Status404NotFound,
                title: "Message introuvable",
                detail: $"Aucun message ne correspond à l'identifiant {id}.");
        }

        return TypedResults.Ok(updated);
    }

    private static async Task<Results<NoContent, ProblemHttpResult>> DeleteMessage(
        Guid id,
        IMessageService messages,
        CancellationToken cancellationToken)
    {
        var deleted = await messages.DeleteAsync(id, cancellationToken);
        if (!deleted)
        {
            return TypedResults.Problem(
                statusCode: StatusCodes.Status404NotFound,
                title: "Message introuvable",
                detail: $"Aucun message ne correspond à l'identifiant {id}.");
        }

        return TypedResults.NoContent();
    }

    private static async Task<Results<NoContent, ProblemHttpResult>> ReplyMessage(
        Guid id,
        ReplyMessageRequest request,
        IMessageService messages,
        CancellationToken cancellationToken)
    {
        if (string.IsNullOrWhiteSpace(request.Subject) || string.IsNullOrWhiteSpace(request.Body))
        {
            return TypedResults.Problem(
                statusCode: StatusCodes.Status400BadRequest,
                title: "Requête invalide",
                detail: "Le sujet et le corps du message sont requis.");
        }

        var sent = await messages.ReplyAsync(id, request.Subject.Trim(), request.Body.Trim(), cancellationToken);
        if (!sent)
        {
            return TypedResults.Problem(
                statusCode: StatusCodes.Status404NotFound,
                title: "Message introuvable",
                detail: $"Aucun message ne correspond à l'identifiant {id}.");
        }

        return TypedResults.NoContent();
    }
}
