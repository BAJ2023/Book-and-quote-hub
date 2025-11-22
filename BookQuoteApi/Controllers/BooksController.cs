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
public class BooksController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IEnumerable<BookResponse>> GetAll()
    {
        var books = await db.Books.OrderByDescending(b => b.CreatedAt).ToListAsync();
        return books.Select(Map);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<BookResponse>> GetById(Guid id)
    {
        var book = await db.Books.FindAsync(id);
        if (book is null) return NotFound();
        return Map(book);
    }

    [HttpPost]
    public async Task<ActionResult<BookResponse>> Create(BookRequest request)
    {
        var book = new Book
        {
            Title = request.Title,
            Author = request.Author,
            PublishedDate = request.PublishedDate,
            CreatedAt = DateTime.UtcNow
        };

        db.Books.Add(book);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = book.Id }, Map(book));
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, BookRequest request)
    {
        var book = await db.Books.FindAsync(id);
        if (book is null) return NotFound();

        book.Title = request.Title;
        book.Author = request.Author;
        book.PublishedDate = request.PublishedDate;
        await db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var book = await db.Books.FindAsync(id);
        if (book is null) return NotFound();
        db.Books.Remove(book);
        await db.SaveChangesAsync();
        return NoContent();
    }

    private static BookResponse Map(Book book) =>
        new(book.Id, book.Title, book.Author, book.PublishedDate, book.CreatedAt);
}
