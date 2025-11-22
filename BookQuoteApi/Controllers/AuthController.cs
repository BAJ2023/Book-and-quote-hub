using BookQuoteApi.Data;
using BookQuoteApi.Dtos;
using BookQuoteApi.Models;
using BookQuoteApi.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BookQuoteApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController(AppDbContext db, TokenService tokens) : ControllerBase
{
    [HttpPost("register")]
    public async Task<ActionResult<AuthResponse>> Register(RegisterRequest request)
    {
        var exists = await db.Users.AnyAsync(u => u.Username == request.Username);
        if (exists)
        {
            return Conflict(new { message = "Användarnamnet är upptaget." });
        }

        var user = new User
        {
            Username = request.Username,
            PasswordHash = PasswordService.Hash(request.Password)
        };

        db.Users.Add(user);
        await db.SaveChangesAsync();

        var token = tokens.Create(user);
        return Ok(new AuthResponse(token, user.Username));
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login(LoginRequest request)
    {
        var user = await db.Users.FirstOrDefaultAsync(u => u.Username == request.Username);
        if (user is null || !PasswordService.Verify(request.Password, user.PasswordHash))
        {
            return Unauthorized(new { message = "Fel användarnamn eller lösenord." });
        }

        var token = tokens.Create(user);
        return Ok(new AuthResponse(token, user.Username));
    }
}
