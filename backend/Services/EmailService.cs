using System.Net;
using System.Net.Mail;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace PortfolioApi.Services;

public interface IEmailService
{
    Task SendAsync(string to, string subject, string body, CancellationToken cancellationToken = default);
}

public sealed class EmailService(IConfiguration configuration, ILogger<EmailService> logger) : IEmailService
{
    public async Task SendAsync(string to, string subject, string body, CancellationToken cancellationToken = default)
    {
        var host = configuration["Email:SmtpHost"];
        if (string.IsNullOrWhiteSpace(host)) return; // SMTP non configuré : no-op

        var port = int.TryParse(configuration["Email:SmtpPort"], out var p) ? p : 587;
        var user = configuration["Email:UserName"];
        var password = configuration["Email:Password"];
        var from = configuration["Email:From"] ?? user;
        var enableSsl = !string.Equals(configuration["Email:EnableSsl"], "false", StringComparison.OrdinalIgnoreCase);

        if (string.IsNullOrWhiteSpace(from)) return;

        try
        {
            using var client = new SmtpClient(host, port)
            {
                EnableSsl = enableSsl,
                Credentials = string.IsNullOrWhiteSpace(user) ? CredentialCache.DefaultNetworkCredentials : new NetworkCredential(user, password),
            };
            var html = BuildTemplate(subject, body);
            using var message = new MailMessage(from, to, subject, html) { IsBodyHtml = true };
            await client.SendMailAsync(message, cancellationToken);
        }
        catch (Exception ex)
        {
            logger.LogWarning(ex, "Envoi d'e-mail échoué vers {To}", to);
        }
    }

    private static string BuildTemplate(string subject, string body)
    {
        var safeSubject = WebUtility.HtmlEncode(subject);
        var safeBody = WebUtility.HtmlEncode(body).Replace("\n", "<br/>");
        return $"""
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{safeSubject}</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Inter,Segoe UI,Arial,sans-serif;color:#141414;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.06);">
          <tr>
            <td style="background:#141414;padding:24px 32px;">
              <p style="margin:0;font-size:12px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#ffe66d;">Portfolio · Koffi Lévis AKALETE</p>
              <h1 style="margin:8px 0 0;font-size:20px;font-weight:700;color:#ffffff;">{safeSubject}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;font-size:15px;line-height:1.6;color:#27272a;">
              {safeBody}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;border-top:1px solid #e4e4e7;font-size:12px;color:#71717a;">
              Envoyé depuis le portfolio · <a href="https://akaletekoffilevis.vercel.app" style="color:#b91c1c;text-decoration:none;">Voir le site</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
""";
    }
}
