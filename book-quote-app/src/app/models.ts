export interface AuthResponse {
  token: string;
  username: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  publishedDate?: string | null;
  createdAt: string;
}

export interface Quote {
  id: string;
  text: string;
  author?: string | null;
}
