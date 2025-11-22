using System.ComponentModel.DataAnnotations;

namespace BookQuoteApi.Dtos;

public record RegisterRequest(
    [Required] string Username,
    [Required] string Password
);

public record LoginRequest(
    [Required] string Username,
    [Required] string Password
);

public record AuthResponse(string Token, string Username);
