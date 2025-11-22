import { Routes } from '@angular/router';
import { authGuard } from './services/auth.guard';
import { BookFormComponent } from './pages/book-form.component';
import { BookListComponent } from './pages/book-list.component';
import { QuotesComponent } from './pages/quotes.component';
import { LoginComponent } from './pages/login.component';
import { RegisterComponent } from './pages/register.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'books' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'books', component: BookListComponent, canActivate: [authGuard] },
  { path: 'books/new', component: BookFormComponent, canActivate: [authGuard] },
  { path: 'books/:id/edit', component: BookFormComponent, canActivate: [authGuard] },
  { path: 'quotes', component: QuotesComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'books' }
];
