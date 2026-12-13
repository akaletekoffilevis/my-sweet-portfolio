using System.ComponentModel.DataAnnotations;

namespace PortfolioApi.Dtos;

public sealed record LoginRequest(
    [property: Required(ErrorMessage = "L'email est requis.")]
    [property: EmailAddress(ErrorMessage = "Le format de l'email est invalide.")]
    [property: StringLength(200, ErrorMessage = "L'email ne peut pas dépasser 200 caractères.")]
    string? Email,
    [property: Required(ErrorMessage = "Le mot de passe est requis.")]
    [property: StringLength(200, ErrorMessage = "Le mot de passe ne peut pas dépasser 200 caractères.")]
    string? Password);

public sealed record AuthUser(string Email, string DisplayName);

public sealed record LoginResponse(string Token, DateTimeOffset ExpiresAt, AuthUser User);
