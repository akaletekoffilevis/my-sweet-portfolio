using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using PortfolioApi.Data;
using PortfolioApi.Dtos;
using PortfolioApi.Models;

namespace PortfolioApi.Services;

public interface IContentService
{
    Task<ContentResponse?> GetAsync(string lang, CancellationToken cancellationToken);

    Task<ContentResponse?> ReplaceAsync(string lang, JsonElement payload, CancellationToken cancellationToken);
}

public sealed class ContentService(PortfolioDbContext db, ILogger<ContentService> logger) : IContentService
{
    public async Task<ContentResponse?> GetAsync(string lang, CancellationToken cancellationToken)
    {
        var code = Languages.Normalize(lang);
        if (code is null)
        {
            return null;
        }

        var document = await db.ContentDocuments
            .AsNoTracking()
            .FirstOrDefaultAsync(d => d.Lang == code, cancellationToken);

        return document is null ? null : ToResponse(document);
    }

    public async Task<ContentResponse?> ReplaceAsync(string lang, JsonElement payload, CancellationToken cancellationToken)
    {
        var code = Languages.Normalize(lang);
        if (code is null)
        {
            return null;
        }

        var document = await db.ContentDocuments.FirstOrDefaultAsync(d => d.Lang == code, cancellationToken);
        if (document is null)
        {
            return null;
        }

        document.Json = ContentValidator.Normalize(payload).ToJsonString();
        document.UpdatedAt = DateTimeOffset.UtcNow;

        await db.SaveChangesAsync(cancellationToken);

        logger.LogInformation("Contenu {Lang} mis à jour.", code);

        return ToResponse(document);
    }

    private static ContentResponse ToResponse(ContentDocument document)
    {
        using var parsed = JsonDocument.Parse(document.Json);
        var root = parsed.RootElement;

        JsonElement Get(string key) =>
            root.TryGetProperty(key, out var value) ? value.Clone() : JsonSerializer.SerializeToElement<object?>(null);

        return new ContentResponse(
            document.Lang,
            Get(ContentKeys.Profile),
            Get(ContentKeys.Skills),
            Get(ContentKeys.Projects),
            Get(ContentKeys.Certifications),
            Get(ContentKeys.Services),
            Get(ContentKeys.Timeline),
            Get(ContentKeys.Method),
            Get(ContentKeys.SoftSkills),
            Get(ContentKeys.Ui),
            Get(ContentKeys.Testimonials),
            Get(ContentKeys.Posts),
            document.UpdatedAt);
    }
}
