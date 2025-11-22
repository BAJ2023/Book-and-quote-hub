using System.Text;
using BookQuoteApi.Data;
using BookQuoteApi.Models;
using BookQuoteApi.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

// Configuration for JWT
builder.Services.Configure<JwtOptions>(builder.Configuration.GetSection("Jwt"));

// EF Core InMemory database
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseInMemoryDatabase("BookQuoteDb"));

builder.Services.AddScoped<TokenService>();
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var jwtSection = builder.Configuration.GetSection("Jwt");
var signingKey = Encoding.UTF8.GetBytes(jwtSection["Key"] ?? "super-secret-key-change-me");

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
}).AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtSection["Issuer"],
        ValidAudience = jwtSection["Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(signingKey)
    };
});

builder.Services.AddAuthorization();
builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend", policy =>
        policy.AllowAnyHeader()
            .AllowAnyMethod()
            .AllowAnyOrigin());
});

var app = builder.Build();

// Seed demo data
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    if (!db.Users.Any())
    {
        var demoUser = new User
        {
            Username = "demo",
            PasswordHash = PasswordService.Hash("demo123")
        };

        db.Users.Add(demoUser);
        db.Books.AddRange(
            new Book { Title = "Clean Code", Author = "Robert C. Martin", PublishedDate = new DateOnly(2008, 8, 1) },
            new Book { Title = "The Pragmatic Programmer", Author = "Andrew Hunt", PublishedDate = new DateOnly(1999, 10, 20) }
        );
        db.Quotes.AddRange(
            new Quote { Text = "Simplicity is the soul of efficiency.", Author = "Austin Freeman", UserId = demoUser.Id },
            new Quote { Text = "Programs must be written for people to read.", Author = "Harold Abelson", UserId = demoUser.Id },
            new Quote { Text = "Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away.", Author = "Antoine de Saint-Exupéry", UserId = demoUser.Id },
            new Quote { Text = "Move slow and build things that last.", Author = "Okänd", UserId = demoUser.Id },
            new Quote { Text = "Code is like humor. When you have to explain it, it’s bad.", Author = "Cory House", UserId = demoUser.Id }
        );
        db.SaveChanges();
    }
}

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Https redirection is disabled to avoid redirect issues when only HTTP is bound locally.
// app.UseHttpsRedirection();
app.UseCors("frontend");
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
