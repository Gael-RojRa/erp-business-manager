using Erp.Api.Data;
using Erp.Api.DTOs;
using Erp.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Erp.Api.Controllers
{
    [ApiController]
    [Route("api/v1/products")]
    public class ProductsController(AppDbContext db) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<List<Product>>> GetAll() =>
            await db.Products.OrderBy(p => p.Name).ToListAsync();

        [HttpPost]
        public async Task<ActionResult<Product>> Create(CreateProductDto dto)
        {
            var sku = dto.Sku.Trim();
            if (await db.Products.AnyAsync(p => p.Sku == sku))
                return Conflict("Ya existe un producto con ese SKU.");

            var product = new Product { Sku = sku, Name = dto.Name.Trim(), Price = dto.Price };
            db.Products.Add(product);
            await db.SaveChangesAsync();

            return Created($"/api/v1/products/{product.Id}", product);
        }
    }
}
