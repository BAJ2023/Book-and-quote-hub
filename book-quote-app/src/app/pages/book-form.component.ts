import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { ApiService } from '../services/api.service';

@Component({
  standalone: true,
  selector: 'app-book-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container py-4">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <div>
          <p class="text-uppercase text-muted small mb-1">{{ isEdit() ? 'Redigera' : 'Ny' }} bok</p>
          <h2 class="fw-bold mb-0">{{ isEdit() ? 'Uppdatera detaljer' : 'Lägg till bok' }}</h2>
        </div>
        <a routerLink="/books" class="btn btn-outline-light">
          <i class="fa-solid fa-arrow-left me-2"></i>Tillbaka
        </a>
      </div>

      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card border-0 rounded-4 p-4">
            <form class="row gy-3" [formGroup]="form" (ngSubmit)="submit()">
              <div class="col-12">
                <label class="form-label">Titel</label>
                <input class="form-control" formControlName="title" placeholder="Titel" />
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label">Författare</label>
                <input class="form-control" formControlName="author" placeholder="Författare" />
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label">Publiceringsdatum</label>
                <input type="date" class="form-control" formControlName="publishedDate" />
              </div>
              <div class="col-12 d-flex justify-content-end gap-2">
                <a routerLink="/books" class="btn btn-outline-light">Avbryt</a>
                <button class="btn btn-primary" [disabled]="form.invalid || loading">
                  <span *ngIf="!loading">Spara</span>
                  <span *ngIf="loading"><i class="fa-solid fa-spinner fa-spin me-2"></i>Sparar...</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class BookFormComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(ApiService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  loading = false;
  bookId: string | null = null;

  isEdit = computed(() => !!this.bookId);

  form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    author: ['', Validators.required],
    publishedDate: ['']
  });

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id');
    if (this.bookId) {
      this.api.getBook(this.bookId).subscribe((book) => {
        this.form.patchValue({
          title: book.title,
          author: book.author,
          publishedDate: book.publishedDate ?? ''
        });
      });
    }
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    const value = this.form.getRawValue();
    const request: Observable<unknown> = this.bookId
      ? this.api.updateBook(this.bookId, value)
      : this.api.createBook(value);

    request.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl('/books');
      },
      error: () => {
        this.loading = false;
        alert('Kunde inte spara boken.');
      }
    });
  }
}
