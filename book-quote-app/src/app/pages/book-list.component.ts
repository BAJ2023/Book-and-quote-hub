import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { Book } from '../models';

@Component({
  standalone: true,
  selector: 'app-book-list',
  imports: [CommonModule, RouterLink, DatePipe],
  template: `
    <div class="container py-4">
      <div class="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 mb-3">
        <div>
          <p class="text-uppercase text-muted small mb-1">Bibliotek</p>
          <h2 class="fw-bold mb-0">Böcker</h2>
          <small class="text-muted">Hantera alla böcker i systemet.</small>
        </div>
        <div class="d-flex gap-2">
          <a class="btn btn-outline-light" routerLink="/quotes">
            <i class="fa-solid fa-quote-left me-2"></i>Mina citat
          </a>
          <a class="btn btn-primary" routerLink="/books/new">
            <i class="fa-solid fa-plus me-2"></i>Lägg till ny bok
          </a>
        </div>
      </div>

      <div class="row g-3">
        <div class="col-12 col-xl-4" *ngFor="let book of books()">
          <div class="card border-0 rounded-4 h-100">
            <div class="card-body">
              <div class="d-flex align-items-start justify-content-between">
                <div>
                  <p class="text-muted small mb-1">Publicerad:
                    <strong>{{ book.publishedDate ? (book.publishedDate | date:'yyyy-MM-dd') : 'Okänt' }}</strong>
                  </p>
                  <h5 class="fw-bold mb-1">{{ book.title }}</h5>
                  <p class="mb-2 text-muted">Av {{ book.author }}</p>
                  <div class="badge bg-light text-dark rounded-pill">
                    <i class="fa-solid fa-clock me-1"></i>{{ book.createdAt | date:'yyyy-MM-dd' }}
                  </div>
                </div>
                <div class="text-end">
                  <button class="btn btn-sm btn-outline-primary me-2" (click)="edit(book.id)">
                    <i class="fa-solid fa-pen-to-square"></i>
                  </button>
                  <button class="btn btn-sm btn-outline-danger" (click)="remove(book.id)">
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="books().length === 0" class="col-12">
          <div class="alert alert-info d-flex align-items-center gap-2">
            <i class="fa-solid fa-circle-info"></i>
            <div>Inga böcker ännu. Klicka på "Lägg till ny bok" för att börja.</div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class BookListComponent implements OnInit {
  private api = inject(ApiService);
  private router = inject(Router);

  books = signal<Book[]>([]);

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.api.getBooks().subscribe((data) => this.books.set(data));
  }

  edit(id: string) {
    this.router.navigate(['/books', id, 'edit']);
  }

  remove(id: string) {
    if (!confirm('Är du säker på att du vill radera boken?')) return;
    this.api.deleteBook(id).subscribe(() => this.load());
  }
}
