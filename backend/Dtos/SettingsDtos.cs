using System.ComponentModel.DataAnnotations;

namespace PortfolioApi.Dtos;

public sealed record SettingsResponse(
    string ActiveDesign,
    string DefaultLang,
    string SiteTitle,
    DateTimeOffset UpdatedAt);

public sealed record UpdateSettingsRequest(
    [property: Required(ErrorMessage = "Le design actif est requis.")]
    [property: RegularExpression("^(editorial|playful|minimal|brutalist|corporate|swiss|magazine|terminal|soft|glass|retro|earthy)$", ErrorMessage = "Le design actif doit être un design valide.")]
    string? ActiveDesign,
    [property: Required(ErrorMessage = "La langue par défaut est requise.")]
    [property: RegularExpression("^(fr|en)$", ErrorMessage = "La langue par défaut doit être « fr » ou « en ».")]
    string? DefaultLang,
    [property: Required(ErrorMessage = "Le titre du site est requis.")]
    [property: StringLength(160, MinimumLength = 1, ErrorMessage = "Le titre du site doit contenir entre 1 et 160 caractères.")]
    string? SiteTitle);

public static class DesignKeys
{
    public const string Editorial = "editorial";
    public const string Playful = "playful";
    public const string Minimal = "minimal";
    public const string Brutalist = "brutalist";
    public const string Corporate = "corporate";
    public const string Swiss = "swiss";
    public const string Magazine = "magazine";
    public const string Terminal = "terminal";
    public const string Soft = "soft";
    public const string Glass = "glass";
    public const string Retro = "retro";
    public const string Earthy = "earthy";

    public static readonly string[] All =
    [
        Editorial, Playful, Minimal, Brutalist, Corporate, Swiss, Magazine, Terminal, Soft, Glass, Retro, Earthy,
    ];
}
