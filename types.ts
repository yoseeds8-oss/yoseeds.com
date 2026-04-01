
export type SeedType = 'Vegetable' | 'Flower' | 'Herb';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: SeedType;
  isBundle?: boolean;
  includedSeeds?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  isAdmin?: boolean;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'Paid' | 'Refunded';
}

export type AppState = 'signin' | 'browsing' | 'checkout' | 'success' | 'journal' | 'assistant' | 'admin';
