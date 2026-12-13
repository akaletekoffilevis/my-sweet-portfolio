using System.Text.Json;

namespace PortfolioApi.Dtos;

/// <summary>
/// Corps attendu par <c>PUT /api/admin/content/{lang}</c> : les clés de contenu de la langue,
/// sans <c>lang</c> ni <c>updatedAt</c>.
/// </summary>
public sealed record ContentPayload(
    JsonElement Profile,
    JsonElement Skills,
    JsonElement Projects,
    JsonElement Certifications,
    JsonElement Services,
    JsonElement Timeline,
    JsonElement Method,
    JsonElement SoftSkills,
    JsonElement Ui,
    JsonElement Testimonials,
    JsonElement Posts);

/// <summary>
/// Réponse renvoyée par <c>GET /api/content/{lang}</c> et <c>GET /api/admin/content/{lang}</c>.
/// </summary>
public sealed record ContentResponse(
    string Lang,
    JsonElement Profile,
    JsonElement Skills,
    JsonElement Projects,
    JsonElement Certifications,
    JsonElement Services,
    JsonElement Timeline,
    JsonElement Method,
    JsonElement SoftSkills,
    JsonElement Ui,
    JsonElement Testimonials,
    JsonElement Posts,
    DateTimeOffset UpdatedAt);

public sealed record HealthResponse(string Status, DateTimeOffset Time);
