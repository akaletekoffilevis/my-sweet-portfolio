using System;
using System.IO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using PortfolioApi.Data;
using PortfolioApi.Models;

namespace PortfolioApi.Endpoints;

public static class UploadEndpoints
{
    public static IEndpointRouteBuilder MapUploadEndpoints(this IEndpointRouteBuilder app)
    {
        // Public download
        app.MapGet("/api/uploads/{id:guid}", async (Guid id, PortfolioDbContext db, CancellationToken ct) =>
        {
            var file = await db.UploadedFiles.AsNoTracking().FirstOrDefaultAsync(f => f.Id == id, ct);
            if (file is null) return Results.NotFound();
            return Results.File(file.Data, file.ContentType, file.FileName);
        })
        .WithName("GetUpload")
        .WithSummary("Télécharge un fichier uploadé")
        .Produces(StatusCodes.Status200OK)
        .ProducesProblem(StatusCodes.Status404NotFound);

        // Admin upload
        var admin = app.MapGroup("/api/admin/uploads")
            .WithTags("Admin · Uploads")
            .RequireAuthorization();

        admin.MapPost("", async (IFormFile file, PortfolioDbContext db, CancellationToken ct) =>
        {
            if (file is null || file.Length == 0)
                return Results.BadRequest(new { message = "Fichier requis." });
            if (file.Length > 10 * 1024 * 1024)
                return Results.BadRequest(new { message = "Fichier trop volumineux (max 10 Mo)." });

            using var ms = new MemoryStream();
            await file.CopyToAsync(ms, ct);
            var uploaded = new UploadedFile
            {
                Id = Guid.NewGuid(),
                FileName = Path.GetFileName(file.FileName),
                ContentType = string.IsNullOrWhiteSpace(file.ContentType) ? "application/octet-stream" : file.ContentType,
                Data = ms.ToArray(),
                CreatedAt = DateTimeOffset.UtcNow,
            };
            db.UploadedFiles.Add(uploaded);
            await db.SaveChangesAsync(ct);
            return Results.Ok(new { id = uploaded.Id, url = $"/api/uploads/{uploaded.Id}", fileName = uploaded.FileName, contentType = uploaded.ContentType, size = uploaded.Data.Length });
        })
        .WithName("UploadFile")
        .WithSummary("Upload un fichier (avatar, CV, certificat)")
        .Accepts<IFormFile>("multipart/form-data")
        .Produces(StatusCodes.Status200OK)
        .ProducesProblem(StatusCodes.Status400BadRequest)
        .ProducesProblem(StatusCodes.Status401Unauthorized)
        .DisableAntiforgery();

        return app;
    }
}
