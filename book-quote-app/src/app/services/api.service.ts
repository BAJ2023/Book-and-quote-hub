import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Book, Quote } from '../models';

const API_URL = 'http://localhost:5054/api';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  // Books
  getBooks() {
    return this.http.get<Book[]>(`${API_URL}/books`);
  }

  getBook(id: string) {
    return this.http.get<Book>(`${API_URL}/books/${id}`);
  }

  createBook(payload: Partial<Book>) {
    return this.http.post<Book>(`${API_URL}/books`, payload);
  }

  updateBook(id: string, payload: Partial<Book>) {
    return this.http.put<void>(`${API_URL}/books/${id}`, payload);
  }

  deleteBook(id: string) {
    return this.http.delete<void>(`${API_URL}/books/${id}`);
  }

  // Quotes
  getQuotes() {
    return this.http.get<Quote[]>(`${API_URL}/quotes`);
  }

  createQuote(payload: Partial<Quote>) {
    return this.http.post<Quote>(`${API_URL}/quotes`, payload);
  }

  updateQuote(id: string, payload: Partial<Quote>) {
    return this.http.put<void>(`${API_URL}/quotes/${id}`, payload);
  }

  deleteQuote(id: string) {
    return this.http.delete<void>(`${API_URL}/quotes/${id}`);
  }
}
