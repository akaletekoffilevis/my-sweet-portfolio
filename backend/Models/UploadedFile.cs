using System;

namespace PortfolioApi.Models;

public class UploadedFile
{
    public Guid Id { get; set; }

    public string FileName { get; set; } = string.Empty;

    public string ContentType { get; set; } = "application/octet-stream";

    public byte[] Data { get; set; } = Array.Empty<byte>();

    public DateTimeOffset CreatedAt { get; set; }
}
