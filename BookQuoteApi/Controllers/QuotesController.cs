using System.Security.Claims;
using BookQuoteApi.Data;
using BookQuoteApi.Dtos;
using BookQuoteApi.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BookQuoteApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class QuotesController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IEnumerable<QuoteResponse>> GetMyQuotes()
    {
        var userId = UserId();
        var quotes = await db.Quotes.Where(q => q.UserId == userId).ToListAsync();
        return quotes.Select(Map);
    }

    [HttpPost]
    public async Task<ActionResult<QuoteResponse>> Create(QuoteRequest request)
    {
        var userId = UserId();
        var quote = new Quote
        {
            Text = request.Text,
            Author = request.Author,
            UserId = userId
        };

        db.Quotes.Add(quote);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetMyQuotes), new { id = quote.Id }, Map(quote));
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, QuoteRequest request)
    {
        var userId = UserId();
        var quote = await db.Quotes.FirstOrDefaultAsync(q => q.Id == id && q.UserId == userId);
        if (quote is null) return NotFound();

        quote.Text = request.Text;
        quote.Author = request.Author;
        await db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var userId = UserId();
        var quote = await db.Quotes.FirstOrDefaultAsync(q => q.Id == id && q.UserId == userId);
        if (quote is null) return NotFound();
        db.Quotes.Remove(quote);
        await db.SaveChangesAsync();
        return NoContent();
    }

    private Guid UserId()
    {
        var id = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return Guid.Parse(id!);
    }

    private static QuoteResponse Map(Quote quote) => new(quote.Id, quote.Text, quote.Author);
}
