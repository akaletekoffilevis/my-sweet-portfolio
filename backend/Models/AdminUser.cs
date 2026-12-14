namespace PortfolioApi.Models;

/// <summary>
/// Compte administrateur autorisé à modifier le contenu du portfolio.
/// </summary>
public class AdminUser
{
    public Guid Id { get; set; } = Guid.NewGuid();

    public string Email { get; set; } = string.Empty;

    public string DisplayName { get; set; } = string.Empty;

    /// <summary>Hash PBKDF2 encodé en Base64.</summary>
    public string PasswordHash { get; set; } = string.Empty;

    /// <summary>Sel aléatoire encodé en Base64.</summary>
    public string PasswordSalt { get; set; } = string.Empty;

    public DateTimeOffset CreatedAt { get; set; }

    public string? ResetToken { get; set; }

    public DateTimeOffset? ResetTokenExpiresAt { get; set; }
}
