using Microsoft.EntityFrameworkCore;
using PersonRegistration.Domain.Entities;

namespace PersonRegistration.Infrastructure.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Persona> Personas { get; set; }
        public DbSet<Contacto> Contactos { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Persona>()
                .HasIndex(p => p.Documento)
                .IsUnique();
        }
    }
}
