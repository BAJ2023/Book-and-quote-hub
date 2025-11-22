import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);

  darkMode = signal<boolean>(localStorage.getItem('bqa_theme') === 'dark');

  isLoggedIn = this.auth.isLoggedIn;
  username = this.auth.username;

  ngOnInit(): void {
    this.applyTheme();
  }

  toggleTheme() {
    this.darkMode.update((v) => !v);
    localStorage.setItem('bqa_theme', this.darkMode() ? 'dark' : 'light');
    this.applyTheme();
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }

  private applyTheme() {
    document.body.classList.toggle('dark', this.darkMode());
  }
}
