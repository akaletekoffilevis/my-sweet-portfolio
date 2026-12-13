namespace PortfolioApi.Services;

/// <summary>Langues supportées par le portfolio.</summary>
public static class Languages
{
    public const string French = "fr";
    public const string English = "en";

    public static readonly string[] Supported = [French, English];

    /// <summary>Retourne le code normalisé ("fr"/"en") ou <c>null</c> si la langue est inconnue.</summary>
    public static string? Normalize(string? lang)
    {
        if (string.IsNullOrWhiteSpace(lang))
        {
            return null;
        }

        var candidate = lang.Trim().ToLowerInvariant();
        return Supported.Contains(candidate, StringComparer.Ordinal) ? candidate : null;
    }
}
