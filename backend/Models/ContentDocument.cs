namespace PortfolioApi.Models;

/// <summary>
/// Contenu éditorial d'une langue, stocké sous forme de document JSON.
/// </summary>
public class ContentDocument
{
    public int Id { get; set; }

    /// <summary>Code langue : "fr" ou "en".</summary>
    public string Lang { get; set; } = string.Empty;

    /// <summary>Document JSON contenant profile, skills, projects, etc.</summary>
    public string Json { get; set; } = "{}";

    public DateTimeOffset UpdatedAt { get; set; }
}
