export interface Review {
  _id: string;
  author: string;
  rating: number;
  body: string;
  verified: boolean;
  createdAt: string;
}

export interface Product {
  _id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  amazonUrl?: string;
  videoUrl?: string;
  imageUrl?: string;
  category?: string;
  tags: string[];
  inStock: boolean;
  featured: boolean;
  reviews: Review[];
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface SuggestedProduct {
  slug: string;
  title: string;
  imageUrl?: string;
  price: number;
}
