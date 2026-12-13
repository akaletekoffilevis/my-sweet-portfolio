using System.Text.Json;
using System.Text.Json.Nodes;
using Microsoft.EntityFrameworkCore;
using PortfolioApi.Data;
using PortfolioApi.Dtos;
using PortfolioApi.Models;
using PortfolioApi.Services;

namespace PortfolioApi.Seed;

/// <summary>Création du schéma SQLite et amorçage des données au démarrage.</summary>
public static class DbInitializer
{
    public static async Task InitializeAsync(
        IServiceProvider services,
        IConfiguration configuration,
        IHostEnvironment environment,
        ILogger logger,
        CancellationToken cancellationToken = default)
    {
        await using var scope = services.CreateAsyncScope();
        var db = scope.ServiceProvider.GetRequiredService<PortfolioDbContext>();

        await db.Database.EnsureCreatedAsync(cancellationToken);

        await SeedContentAsync(db, environment, logger, cancellationToken);
        await SeedSettingsAsync(db, cancellationToken);
        await SeedAdminAsync(db, scope.ServiceProvider, configuration, logger, cancellationToken);

        await db.SaveChangesAsync(cancellationToken);
    }

    private static async Task SeedContentAsync(
        PortfolioDbContext db,
        IHostEnvironment environment,
        ILogger logger,
        CancellationToken cancellationToken)
    {
        if (await db.ContentDocuments.AnyAsync(cancellationToken))
        {
            return;
        }

        var path = new[]
            {
                Path.Combine(environment.ContentRootPath, "Seed", "portfolio.json"),
                Path.Combine(AppContext.BaseDirectory, "Seed", "portfolio.json")
            }
            .FirstOrDefault(File.Exists);

        if (path is null)
        {
            logger.LogWarning("Seed/portfolio.json introuvable : le contenu ne sera pas amorcé.");
            return;
        }

        await using var stream = File.OpenRead(path);
        using var seed = await JsonDocument.ParseAsync(stream, cancellationToken: cancellationToken);
        var root = seed.RootElement;
        var now = DateTimeOffset.UtcNow;

        foreach (var lang in Languages.Supported)
        {
            var content = new JsonObject();

            foreach (var (key, kind) in ContentKeys.All)
            {
                JsonNode? node = null;

                if (root.TryGetProperty(key, out var section) &&
                    section.ValueKind == JsonValueKind.Object &&
                    section.TryGetProperty(lang, out var localized))
                {
                    node = JsonNode.Parse(localized.GetRawText());
                }

                node ??= kind == JsonValueKind.Array ? new JsonArray() : new JsonObject();
                content[key] = node;
            }

            db.ContentDocuments.Add(new ContentDocument
            {
                Lang = lang,
                Json = content.ToJsonString(),
                UpdatedAt = now
            });
        }

        logger.LogInformation("Contenu amorcé pour les langues : {Languages}.", string.Join(", ", Languages.Supported));
    }

    private static async Task SeedSettingsAsync(PortfolioDbContext db, CancellationToken cancellationToken)
    {
        var defaults = new Dictionary<string, string>(StringComparer.Ordinal)
        {
            [SettingsService.ActiveDesignKey] = SettingsService.DefaultActiveDesign,
            [SettingsService.DefaultLangKey] = SettingsService.DefaultLang,
            [SettingsService.SiteTitleKey] = SettingsService.DefaultSiteTitle
        };

        var existing = await db.Settings.Select(setting => setting.Key).ToListAsync(cancellationToken);
        var now = DateTimeOffset.UtcNow;

        foreach (var (key, value) in defaults)
        {
            if (!existing.Contains(key, StringComparer.Ordinal))
            {
                db.Settings.Add(new Setting { Key = key, Value = value, UpdatedAt = now });
            }
        }
    }

    private static async Task SeedAdminAsync(
        PortfolioDbContext db,
        IServiceProvider services,
        IConfiguration configuration,
        ILogger logger,
        CancellationToken cancellationToken)
    {
        if (await db.AdminUsers.AnyAsync(cancellationToken))
        {
            return;
        }

        var email = (configuration["Seed:AdminEmail"] ?? "admin@portfolio.local").Trim().ToLowerInvariant();
        var password = configuration["Seed:AdminPassword"] ?? "ChangeMe123!";

        var hasher = services.GetRequiredService<IPasswordHasher>();
        var (hash, salt) = hasher.Hash(password);

        db.AdminUsers.Add(new AdminUser
        {
            Email = email,
            DisplayName = "Administrateur",
            PasswordHash = hash,
            PasswordSalt = salt,
            CreatedAt = DateTimeOffset.UtcNow
        });

        logger.LogInformation("Compte administrateur créé : {Email}.", email);
    }
}
