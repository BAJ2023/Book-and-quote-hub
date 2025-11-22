## BookQuoteApi (.NET 9)

Minimal JWT-skyddat REST-API för böcker och användarägda citat. Lagring sker i EF Core InMemory (enkelt att byta till riktig databas).

### Starta lokalt
```bash
dotnet run
```
API lyssnar som standard på `http://localhost:5054`.

### Demoanvändare
- Användarnamn: `demo`
- Lösenord: `demo123`

### Viktiga endpoints
- `POST /api/auth/register` – skapa användare och få token
- `POST /api/auth/login` – logga in och få token
- `GET/POST/PUT/DELETE /api/books` – CRUD på böcker (kräver JWT)
- `GET/POST/PUT/DELETE /api/quotes` – CRUD på egna citat (kräver JWT)

### Anteckningar
- Ändra JWT-nyckel i `appsettings*.json` innan produktion.
- CORS är öppen (`AllowAnyOrigin`) för enkel front-end testning; justera vid behov.
