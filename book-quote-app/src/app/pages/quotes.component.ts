import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { Quote } from '../models';

@Component({
  standalone: true,
  selector: 'app-quotes',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container py-4">
      <div class="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 mb-4">
        <div>
          <p class="text-uppercase text-muted small mb-1">Mina citat</p>
          <h2 class="fw-bold mb-0">Favoriter</h2>
          <small class="text-muted">Lägg till, redigera och radera dina citat.</small>
        </div>
        <a class="btn btn-outline-light" routerLink="/books">
          <i class="fa-solid fa-book-open me-2"></i>Till böcker
        </a>
      </div>

      <div class="row g-3 mb-3">
        <div class="col-12 col-lg-6">
          <div class="card border-0 rounded-4 p-4 h-100">
            <h5 class="fw-bold mb-3">Lägg till nytt citat</h5>
            <form class="row gy-3" [formGroup]="form" (ngSubmit)="submit()">
              <div class="col-12">
                <label class="form-label">Text</label>
                <textarea class="form-control" rows="3" formControlName="text"></textarea>
              </div>
              <div class="col-12">
                <label class="form-label">Författare / källa</label>
                <input class="form-control" formControlName="author" placeholder="Valfritt" />
              </div>
              <div class="col-12 d-flex justify-content-end">
                <button class="btn btn-primary" [disabled]="form.invalid || loading">
                  <span *ngIf="!loading">Spara</span>
                  <span *ngIf="loading"><i class="fa-solid fa-spinner fa-spin me-2"></i>Sparar...</span>
                </button>
              </div>
            </form>
          </div>
        </div>
        <div class="col-12 col-lg-6">
          <div class="card border-0 rounded-4 p-4 h-100">
            <h5 class="fw-bold mb-3">Snabba tips</h5>
            <ul class="list-unstyled text-muted small mb-0">
              <li class="mb-2"><i class="fa-solid fa-mobile-screen-button me-2 text-primary"></i>Designen är fullt responsiv.</li>
              <li class="mb-2"><i class="fa-solid fa-user-lock me-2 text-primary"></i>Alla citat är kopplade till ditt konto.</li>
              <li class="mb-2"><i class="fa-solid fa-swatchbook me-2 text-primary"></i>Byt tema med knappen i toppmenyn.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="row g-3">
        <div class="col-12 col-md-6 col-xl-4" *ngFor="let quote of quotes()">
          <div class="card border-0 rounded-4 h-100">
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <span class="badge bg-light text-dark"><i class="fa-solid fa-quote-left me-1"></i>Citat</span>
                <div class="btn-group btn-group-sm">
                  <button class="btn btn-outline-primary" (click)="startEdit(quote)">Redigera</button>
                  <button class="btn btn-outline-danger" (click)="remove(quote.id)">Ta bort</button>
                </div>
              </div>
              <p class="flex-fill fs-6">{{ quote.text }}</p>
              <div class="text-muted small">
                <i class="fa-solid fa-pen-nib me-1"></i>{{ quote.author || 'Okänd' }}
              </div>
            </div>
          </div>
        </div>

        <div *ngIf="quotes().length === 0" class="col-12">
          <div class="alert alert-info d-flex align-items-center gap-2">
            <i class="fa-solid fa-circle-info"></i>
            <div>Inga citat ännu. Lägg till ditt första citat ovan.</div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class QuotesComponent implements OnInit {
  private api = inject(ApiService);
  private fb = inject(FormBuilder);

  loading = false;
  editingId: string | null = null;
  quotes = signal<Quote[]>([]);

  form = this.fb.nonNullable.group({
    text: ['', [Validators.required, Validators.maxLength(500)]],
    author: ['']
  });

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.api.getQuotes().subscribe((data) => this.quotes.set(data));
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    const payload = this.form.getRawValue();
    const request: Observable<unknown> = this.editingId
      ? this.api.updateQuote(this.editingId, payload)
      : this.api.createQuote(payload);

    request.subscribe({
      next: () => {
        this.loading = false;
        this.form.reset({ text: '', author: '' });
        this.editingId = null;
        this.load();
      },
      error: () => {
        this.loading = false;
        alert('Kunde inte spara citatet.');
      }
    });
  }

  startEdit(quote: Quote) {
    this.editingId = quote.id;
    this.form.patchValue({ text: quote.text, author: quote.author || '' });
  }

  remove(id: string) {
    if (!confirm('Ta bort citatet?')) return;
    this.api.deleteQuote(id).subscribe(() => this.load());
  }
}
