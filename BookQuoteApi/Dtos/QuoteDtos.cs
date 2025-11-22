using System.ComponentModel.DataAnnotations;

namespace BookQuoteApi.Dtos;

public record QuoteRequest(
    [Required] string Text,
    string? Author
);

public record QuoteResponse(Guid Id, string Text, string? Author);
