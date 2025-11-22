using System.ComponentModel.DataAnnotations;

namespace BookQuoteApi.Models;

public class User
{
    public Guid Id { get; set; } = Guid.NewGuid();

    [Required]
    public string Username { get; set; } = string.Empty;

    [Required]
    public string PasswordHash { get; set; } = string.Empty;

    public ICollection<Quote> Quotes { get; set; } = new List<Quote>();
}
