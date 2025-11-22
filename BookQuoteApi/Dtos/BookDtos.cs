using System.ComponentModel.DataAnnotations;

namespace BookQuoteApi.Dtos;

public record BookRequest(
    [Required] string Title,
    [Required] string Author,
    DateOnly? PublishedDate
);

public record BookResponse(Guid Id, string Title, string Author, DateOnly? PublishedDate, DateTime CreatedAt);
