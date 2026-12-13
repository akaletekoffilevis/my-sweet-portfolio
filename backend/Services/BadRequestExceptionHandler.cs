using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

namespace PortfolioApi.Services;

/// <summary>
/// Traduit les erreurs de lecture de requête (JSON mal formé, encodage UTF-8 invalide,
/// corps trop volumineux...) en codes 4xx explicites plutôt qu'en 500 générique.
/// </summary>
public sealed class BadRequestExceptionHandler(ILogger<BadRequestExceptionHandler> logger) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(
        HttpContext httpContext,
        Exception exception,
        CancellationToken cancellationToken)
    {
        if (exception is not BadHttpRequestException badRequest)
        {
            return false;
        }

        logger.LogWarning(badRequest, "Requête rejetée : corps illisible ou invalide.");

        httpContext.Response.StatusCode = badRequest.StatusCode;

        await httpContext.Response.WriteAsJsonAsync(
            new ProblemDetails
            {
                Status = badRequest.StatusCode,
                Title = "Requête invalide",
                Detail = "Le corps de la requête est mal formé. Vérifiez qu'il s'agit de JSON valide encodé en UTF-8.",
                Type = "https://tools.ietf.org/html/rfc9110#section-15.5.1"
            },
            cancellationToken);

        return true;
    }
}
