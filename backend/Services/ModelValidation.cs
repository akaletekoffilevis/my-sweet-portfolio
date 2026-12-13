using System.ComponentModel.DataAnnotations;

namespace PortfolioApi.Services;

/// <summary>Validation des DTO annotés avec DataAnnotations, compatible Minimal APIs.</summary>
public static class ModelValidation
{
    /// <summary>Retourne les erreurs par propriété, ou <c>null</c> si le modèle est valide.</summary>
    public static Dictionary<string, string[]>? Validate(object model)
    {
        var results = new List<ValidationResult>();
        var context = new ValidationContext(model);

        if (Validator.TryValidateObject(model, context, results, validateAllProperties: true))
        {
            return null;
        }

        return results
            .GroupBy(result => result.MemberNames.FirstOrDefault() ?? "body")
            .ToDictionary(
                group => group.Key.Length > 0 ? char.ToLowerInvariant(group.Key[0]) + group.Key[1..] : "body",
                group => group.Select(result => result.ErrorMessage ?? "Valeur invalide.").ToArray(),
                StringComparer.Ordinal);
    }
}
