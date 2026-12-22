using Erp.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Erp.Api.Data
{
    public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
    {
        public DbSet<Product> Products => Set<Product>();

        protected override void OnModelCreating(ModelBuilder b)
        {
            b.Entity<Product>().HasIndex(p => p.Sku).IsUnique();
            b.Entity<Product>().Property(p => p.Price).HasPrecision(18, 2);
        }
    }
}
