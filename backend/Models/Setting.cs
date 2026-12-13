namespace PortfolioApi.Models;

/// <summary>
/// Réglage applicatif clé/valeur (design actif, langue par défaut, titre du site...).
/// </summary>
public class Setting
{
    public string Key { get; set; } = string.Empty;

    public string Value { get; set; } = string.Empty;

    public DateTimeOffset UpdatedAt { get; set; }
}
