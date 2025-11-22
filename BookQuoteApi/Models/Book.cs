using System.ComponentModel.DataAnnotations;

namespace BookQuoteApi.Models;

public class Book
{
    public Guid Id { get; set; } = Guid.NewGuid();

    [Required]
    public string Title { get; set; } = string.Empty;

    [Required]
    public string Author { get; set; } = string.Empty;

    public DateOnly? PublishedDate { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
