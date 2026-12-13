using System.ComponentModel.DataAnnotations;

namespace PortfolioApi.Dtos;

/// <summary>Création d'un message depuis le formulaire de contact public.</summary>
public sealed record CreateMessageRequest(
    [property: Required(ErrorMessage = "Le nom est requis.")]
    [property: StringLength(120, MinimumLength = 2, ErrorMessage = "Le nom doit contenir entre 2 et 120 caractères.")]
    string? Name,
    [property: Required(ErrorMessage = "L'email est requis.")]
    [property: EmailAddress(ErrorMessage = "Le format de l'email est invalide.")]
    [property: StringLength(200, ErrorMessage = "L'email ne peut pas dépasser 200 caractères.")]
    string? Email,
    [property: StringLength(160, ErrorMessage = "Le sujet ne peut pas dépasser 160 caractères.")]
    string? Subject,
    [property: StringLength(40, ErrorMessage = "Le numéro WhatsApp ne peut pas dépasser 40 caractères.")]
    string? Whatsapp,
    [property: Required(ErrorMessage = "Le message est requis.")]
    [property: StringLength(4000, MinimumLength = 10, ErrorMessage = "Le message doit contenir entre 10 et 4000 caractères.")]
    string? Message);

public sealed record CreateMessageResponse(Guid Id, DateTime CreatedAt);

public sealed record MessageItem(
    Guid Id,
    string Name,
    string Email,
    string? Subject,
    string? Whatsapp,
    string Message,
    string Status,
    DateTime CreatedAt);

public sealed record PagedMessages(
    IReadOnlyList<MessageItem> Items,
    int Total,
    int Page,
    int PageSize);

/// <summary>Mise à jour du statut d'un message (new, read, archived).</summary>
public sealed record UpdateMessageStatusRequest(
    [property: Required(ErrorMessage = "Le statut est requis.")]
    [property: RegularExpression("^(new|read|archived)$", ErrorMessage = "Le statut doit être « new », « read » ou « archived ».")]
    string? Status);

public sealed record ReplyMessageRequest(
    [property: Required(ErrorMessage = "Le sujet est requis.")]
    [property: StringLength(200, MinimumLength = 1)]
    string? Subject,
    [property: Required(ErrorMessage = "Le corps est requis.")]
    [property: StringLength(10000, MinimumLength = 1)]
    string? Body);
