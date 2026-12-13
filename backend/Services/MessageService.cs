using Microsoft.EntityFrameworkCore;
using PortfolioApi.Data;
using PortfolioApi.Dtos;
using PortfolioApi.Models;

namespace PortfolioApi.Services;

public interface IMessageService
{
    Task<CreateMessageResponse> CreateAsync(CreateMessageRequest request, CancellationToken cancellationToken);

    Task<PagedMessages> ListAsync(string? status, int page, int pageSize, CancellationToken cancellationToken);

    Task<MessageItem?> UpdateStatusAsync(Guid id, string status, CancellationToken cancellationToken);

    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken);

    Task<bool> ReplyAsync(Guid id, string subject, string body, CancellationToken cancellationToken);
}

public sealed class MessageService(PortfolioDbContext db, IEmailService email) : IMessageService
{
    public const int MaxPageSize = 100;

    public async Task<CreateMessageResponse> CreateAsync(CreateMessageRequest request, CancellationToken cancellationToken)
    {
        var message = new Message
        {
            Name = request.Name!.Trim(),
            Email = request.Email!.Trim().ToLowerInvariant(),
            Subject = Clean(request.Subject),
            Whatsapp = Clean(request.Whatsapp),
            Body = request.Message!.Trim(),
            Status = MessageStatuses.New,
            CreatedAt = DateTime.UtcNow
        };

        db.Messages.Add(message);
        await db.SaveChangesAsync(cancellationToken);

        _ = Task.Run(async () =>
        {
            try
            {
                await email.SendAsync(
                    "admin@portfolio.local",
                    $"Nouveau message : {message.Subject ?? "(sans sujet)"}",
                    $"De : {message.Name} <{message.Email}>\n\n{message.Body}",
                    CancellationToken.None);
            }
            catch
            {
                // best-effort
            }
        });

        return new CreateMessageResponse(message.Id, message.CreatedAt);
    }

    public async Task<PagedMessages> ListAsync(string? status, int page, int pageSize, CancellationToken cancellationToken)
    {
        page = page < 1 ? 1 : page;
        pageSize = pageSize is < 1 or > MaxPageSize ? Math.Clamp(pageSize, 1, MaxPageSize) : pageSize;

        var query = db.Messages.AsNoTracking().AsQueryable();

        if (MessageStatuses.IsValid(status))
        {
            var normalized = status!.Trim().ToLowerInvariant();
            query = query.Where(message => message.Status == normalized);
        }

        var total = await query.CountAsync(cancellationToken);
        var items = await query
            .OrderByDescending(message => message.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(message => new MessageItem(
                message.Id,
                message.Name,
                message.Email,
                message.Subject,
                message.Whatsapp,
                message.Body,
                message.Status,
                message.CreatedAt))
            .ToListAsync(cancellationToken);

        return new PagedMessages(items, total, page, pageSize);
    }

    public async Task<MessageItem?> UpdateStatusAsync(Guid id, string status, CancellationToken cancellationToken)
    {
        var message = await db.Messages.FirstOrDefaultAsync(m => m.Id == id, cancellationToken);
        if (message is null)
        {
            return null;
        }

        var normalized = status.Trim().ToLowerInvariant();
        message.Status = normalized;
        message.ReadAt = normalized switch
        {
            MessageStatuses.Read => message.ReadAt ?? DateTime.UtcNow,
            MessageStatuses.New => null,
            _ => message.ReadAt
        };

        await db.SaveChangesAsync(cancellationToken);
        return ToItem(message);
    }

    public async Task<bool> ReplyAsync(Guid id, string subject, string body, CancellationToken cancellationToken)
    {
        var message = await db.Messages.AsNoTracking().FirstOrDefaultAsync(m => m.Id == id, cancellationToken);
        if (message is null) return false;
        await email.SendAsync(message.Email, subject, body, cancellationToken);
        return true;
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken)
    {
        var message = await db.Messages.FirstOrDefaultAsync(m => m.Id == id, cancellationToken);
        if (message is null)
        {
            return false;
        }

        db.Messages.Remove(message);
        await db.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static MessageItem ToItem(Message message) => new(
        message.Id,
        message.Name,
        message.Email,
        message.Subject,
        message.Whatsapp,
        message.Body,
        message.Status,
        message.CreatedAt);

    private static string? Clean(string? value) => string.IsNullOrWhiteSpace(value) ? null : value.Trim();
}
