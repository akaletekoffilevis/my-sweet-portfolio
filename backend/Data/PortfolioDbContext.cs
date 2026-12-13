using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;
using PortfolioApi.Models;

namespace PortfolioApi.Data;

public class PortfolioDbContext(DbContextOptions<PortfolioDbContext> options) : DbContext(options)
{
    public DbSet<ContentDocument> ContentDocuments => Set<ContentDocument>();

    public DbSet<Setting> Settings => Set<Setting>();

    public DbSet<Message> Messages => Set<Message>();

    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();

    public DbSet<UploadedFile> UploadedFiles => Set<UploadedFile>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<ContentDocument>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Lang).IsRequired().HasMaxLength(5);
            entity.HasIndex(e => e.Lang).IsUnique();
            entity.Property(e => e.Json).IsRequired();
        });

        modelBuilder.Entity<Setting>(entity =>
        {
            entity.HasKey(e => e.Key);
            entity.Property(e => e.Key).HasMaxLength(100);
            entity.Property(e => e.Value).IsRequired();
        });

        // SQLite ne sait pas trier les DateTimeOffset : on stocke des DateTime UTC
        // et on ré-applique le Kind Utc à la lecture pour une sérialisation ISO « Z ».
        var utcConverter = new ValueConverter<DateTime, DateTime>(
            value => value.ToUniversalTime(),
            value => DateTime.SpecifyKind(value, DateTimeKind.Utc));

        modelBuilder.Entity<Message>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.CreatedAt).HasConversion(utcConverter);
            entity.Property(e => e.ReadAt).HasConversion(utcConverter);
            entity.Property(e => e.Name).IsRequired().HasMaxLength(120);
            entity.Property(e => e.Email).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Subject).HasMaxLength(160);
            entity.Property(e => e.Whatsapp).HasMaxLength(40);
            entity.Property(e => e.Body).IsRequired().HasMaxLength(4000);
            entity.Property(e => e.Status).IsRequired().HasMaxLength(20);
            entity.HasIndex(e => e.Status);
            entity.HasIndex(e => e.CreatedAt);
        });

        modelBuilder.Entity<AdminUser>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Email).IsRequired().HasMaxLength(200);
            entity.HasIndex(e => e.Email).IsUnique();
            entity.Property(e => e.DisplayName).IsRequired().HasMaxLength(120);
            entity.Property(e => e.PasswordHash).IsRequired();
            entity.Property(e => e.PasswordSalt).IsRequired();
        });

        modelBuilder.Entity<UploadedFile>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.FileName).IsRequired().HasMaxLength(260);
            entity.Property(e => e.ContentType).IsRequired().HasMaxLength(120);
        });
    }
}
