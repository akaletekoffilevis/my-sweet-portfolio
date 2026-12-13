namespace PortfolioApi.Models;

/// <summary>
/// Message reçu via le formulaire de contact du portfolio.
/// </summary>
public class Message
{
    public Guid Id { get; set; } = Guid.NewGuid();

    public string Name { get; set; } = string.Empty;

    public string Email { get; set; } = string.Empty;

    public string? Subject { get; set; }

    public string? Whatsapp { get; set; }

    public string Body { get; set; } = string.Empty;

    /// <summary>"new", "read" ou "archived".</summary>
    public string Status { get; set; } = MessageStatuses.New;

    /// <summary>Horodatage UTC (DateTime pour permettre le tri côté SQLite).</summary>
    public DateTime CreatedAt { get; set; }

    public DateTime? ReadAt { get; set; }
}

public static class MessageStatuses
{
    public const string New = "new";
    public const string Read = "read";
    public const string Archived = "archived";

    public static readonly string[] All = [New, Read, Archived];

    public static bool IsValid(string? status) =>
        status is not null && All.Contains(status, StringComparer.OrdinalIgnoreCase);
}
