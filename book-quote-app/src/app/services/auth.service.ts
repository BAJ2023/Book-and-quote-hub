import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { tap } from 'rxjs';
import { AuthResponse } from '../models';

const TOKEN_KEY = 'bqa_token';
const USERNAME_KEY = 'bqa_username';
const API_URL = 'http://localhost:5054/api';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenSignal = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  private usernameSignal = signal<string | null>(localStorage.getItem(USERNAME_KEY));

  isLoggedIn = computed(() => !!this.tokenSignal());
  username = computed(() => this.usernameSignal());

  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    return this.http.post<AuthResponse>(`${API_URL}/auth/login`, { username, password }).pipe(
      tap((res) => this.persistSession(res))
    );
  }

  register(username: string, password: string) {
    return this.http.post<AuthResponse>(`${API_URL}/auth/register`, { username, password }).pipe(
      tap((res) => this.persistSession(res))
    );
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USERNAME_KEY);
    this.tokenSignal.set(null);
    this.usernameSignal.set(null);
  }

  token(): string | null {
    return this.tokenSignal();
  }

  private persistSession(res: AuthResponse) {
    localStorage.setItem(TOKEN_KEY, res.token);
    localStorage.setItem(USERNAME_KEY, res.username);
    this.tokenSignal.set(res.token);
    this.usernameSignal.set(res.username);
  }
}
