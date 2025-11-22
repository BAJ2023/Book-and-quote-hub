import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-5">
          <div class="card border-0 rounded-4 p-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div>
                <p class="text-uppercase text-muted small mb-1">Skapa konto</p>
                <h3 class="fw-bold mb-0">Registrera dig</h3>
              </div>
              <div class="text-primary display-6">
                <i class="fa-solid fa-user-plus"></i>
              </div>
            </div>
            <form class="row gy-3" [formGroup]="form" (ngSubmit)="submit()">
              <div class="col-12">
                <label class="form-label">Användarnamn</label>
                <input class="form-control" formControlName="username" placeholder="bokälskare" />
              </div>
              <div class="col-12">
                <label class="form-label">Lösenord</label>
                <input
                  class="form-control"
                  type="password"
                  formControlName="password"
                  placeholder="minst 6 tecken"
                />
              </div>
              <div class="col-12">
                <button class="btn btn-primary w-100 py-2" [disabled]="form.invalid || loading">
                  <span *ngIf="!loading">Registrera</span>
                  <span *ngIf="loading"><i class="fa-solid fa-spinner fa-spin me-2"></i>Sparar...</span>
                </button>
              </div>
            </form>
            <div class="d-flex justify-content-between align-items-center mt-3">
              <span class="text-muted small">Har du konto?</span>
              <a routerLink="/login" class="fw-semibold">Logga in</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = false;

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    const { username, password } = this.form.getRawValue();
    this.auth.register(username, password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl('/books');
      },
      error: () => {
        this.loading = false;
        alert('Kunde inte skapa användare (användarnamnet kan vara upptaget).');
      }
    });
  }
}
