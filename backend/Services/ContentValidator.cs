using System.Text.Json;

namespace PortfolioApi.Services;

/// <summary>Clés attendues dans le document de contenu d'une langue.</summary>
public static class ContentKeys
{
    public const string Profile = "profile";
    public const string Skills = "skills";
    public const string Projects = "projects";
    public const string Certifications = "certifications";
    public const string Services = "services";
    public const string Timeline = "timeline";
    public const string Method = "method";
    public const string SoftSkills = "softSkills";
    public const string Ui = "ui";
    public const string Testimonials = "testimonials";
    public const string Posts = "posts";

    public static readonly (string Key, JsonValueKind Kind)[] All =
    [
        (Profile, JsonValueKind.Object),
        (Skills, JsonValueKind.Array),
        (Projects, JsonValueKind.Array),
        (Certifications, JsonValueKind.Array),
        (Services, JsonValueKind.Array),
        (Timeline, JsonValueKind.Array),
        (Method, JsonValueKind.Array),
        (SoftSkills, JsonValueKind.Array),
        (Ui, JsonValueKind.Object),
        (Testimonials, JsonValueKind.Array),
        (Posts, JsonValueKind.Array)
    ];
}

/// <summary>Validation structurelle du payload de contenu envoyé par l'admin.</summary>
public static class ContentValidator
{
    public static Dictionary<string, string[]> Validate(JsonElement payload)
    {
        var errors = new Dictionary<string, string[]>(StringComparer.Ordinal);

        if (payload.ValueKind != JsonValueKind.Object)
        {
            errors["body"] = ["Le contenu doit être un objet JSON."];
            return errors;
        }

        foreach (var (key, kind) in ContentKeys.All)
        {
            if (!payload.TryGetProperty(key, out var value))
            {
                errors[key] = [$"La propriété « {key} » est requise."];
                continue;
            }

            if (value.ValueKind != kind)
            {
                var expected = kind == JsonValueKind.Object ? "un objet" : "un tableau";
                errors[key] = [$"La propriété « {key} » doit être {expected} JSON."];
            }
        }

        return errors;
    }

    /// <summary>Ne conserve que les clés connues, dans un ordre canonique.</summary>
    public static System.Text.Json.Nodes.JsonObject Normalize(JsonElement payload)
    {
        var normalized = new System.Text.Json.Nodes.JsonObject();
        foreach (var (key, _) in ContentKeys.All)
        {
            normalized[key] = System.Text.Json.Nodes.JsonNode.Parse(payload.GetProperty(key).GetRawText());
        }

        return normalized;
    }
}
