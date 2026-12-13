using Microsoft.EntityFrameworkCore;
using PortfolioApi.Data;
using PortfolioApi.Dtos;
using PortfolioApi.Models;

namespace PortfolioApi.Services;

public interface ISettingsService
{
    Task<SettingsResponse> GetAsync(CancellationToken cancellationToken);

    Task<SettingsResponse> UpdateAsync(string activeDesign, string defaultLang, string siteTitle, CancellationToken cancellationToken);
}

public sealed class SettingsService(PortfolioDbContext db) : ISettingsService
{
    public const string ActiveDesignKey = "activeDesign";
    public const string DefaultLangKey = "defaultLang";
    public const string SiteTitleKey = "siteTitle";

    public const string DefaultActiveDesign = DesignKeys.Editorial;
    public const string DefaultLang = Languages.French;
    public const string DefaultSiteTitle = "Koffi Lévis AKALETE — Développeur Full Stack Junior";

    public async Task<SettingsResponse> GetAsync(CancellationToken cancellationToken)
    {
        var rows = await db.Settings.AsNoTracking().ToListAsync(cancellationToken);
        return Map(rows);
    }

    public async Task<SettingsResponse> UpdateAsync(string activeDesign, string defaultLang, string siteTitle, CancellationToken cancellationToken)
    {
        var rows = await db.Settings.ToListAsync(cancellationToken);
        var now = DateTimeOffset.UtcNow;

        Upsert(rows, ActiveDesignKey, activeDesign.Trim().ToLowerInvariant(), now);
        Upsert(rows, DefaultLangKey, defaultLang.Trim().ToLowerInvariant(), now);
        Upsert(rows, SiteTitleKey, siteTitle.Trim(), now);

        await db.SaveChangesAsync(cancellationToken);
        return Map(rows);
    }

    private static void Upsert(List<Setting> rows, string key, string value, DateTimeOffset now)
    {
        var existing = rows.FirstOrDefault(row => row.Key == key);
        if (existing is null)
        {
            rows.Add(new Setting { Key = key, Value = value, UpdatedAt = now });
            return;
        }

        existing.Value = value;
        existing.UpdatedAt = now;
    }

    private static SettingsResponse Map(IEnumerable<Setting> rows)
    {
        var list = rows.ToList();

        string Value(string key, string fallback) =>
            list.FirstOrDefault(row => row.Key == key)?.Value ?? fallback;

        var updatedAt = list.Count == 0 ? DateTimeOffset.UtcNow : list.Max(row => row.UpdatedAt);

        return new SettingsResponse(
            Value(ActiveDesignKey, DefaultActiveDesign),
            Value(DefaultLangKey, DefaultLang),
            Value(SiteTitleKey, DefaultSiteTitle),
            updatedAt);
    }
}
