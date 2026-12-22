using System.ComponentModel.DataAnnotations;

namespace Erp.Api.DTOs
{
    public class CreateProductDto
    {
        [Required] public string Sku { get; set; } = "";
        [Required] public string Name { get; set; } = "";
        [Range(0, 999999999)] public decimal Price { get; set; }
    }
}
