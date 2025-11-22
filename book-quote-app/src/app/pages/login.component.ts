import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-5">
          <div class="card border-0 rounded-4 p-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <div>
                <p class="text-uppercase text-muted small mb-1">Välkommen tillbaka</p>
                <h3 class="fw-bold mb-0">Logga in</h3>
              </div>
              <div class="text-primary display-6">
                <i class="fa-solid fa-book-bookmark"></i>
              </div>
            </div>
            <form class="row gy-3" [formGroup]="form" (ngSubmit)="submit()">
              <div class="col-12">
                <label class="form-label">Användarnamn</label>
                <input class="form-control" formControlName="username" placeholder="demo" />
              </div>
              <div class="col-12">
                <label class="form-label">Lösenord</label>
                <input
                  class="form-control"
                  type="password"
                  formControlName="password"
                  placeholder="••••••"
                />
              </div>
              <div class="col-12">
                <button class="btn btn-primary w-100 py-2" [disabled]="form.invalid || loading">
                  <span *ngIf="!loading">Logga in</span>
                  <span *ngIf="loading"><i class="fa-solid fa-spinner fa-spin me-2"></i>Loggar in...</span>
                </button>
              </div>
            </form>
            <div class="d-flex justify-content-between align-items-center mt-3">
              <span class="text-muted small">Ingen användare?</span>
              <a routerLink="/register" class="fw-semibold">Registrera dig</a>
            </div>
            <div class="alert alert-info mt-3 mb-0">
              Demo: <strong>demo</strong> / <strong>demo123</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = false;

  form = this.fb.nonNullable.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    const { username, password } = this.form.getRawValue();
    this.auth.login(username, password).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl('/books');
      },
      error: () => {
        this.loading = false;
        alert('Fel användarnamn eller lösenord.');
      }
    });
  }
}
