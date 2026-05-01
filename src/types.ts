export type UserRole = 'admin' | 'santri' | 'customer';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'recycle' | 'maggot';
  stock: number;
  imageUrl: string;
  createdAt: string;
}

export interface Class {
  id: string;
  title: string;
  description: string;
  price: number;
  instructor: string;
  imageUrl: string;
  createdAt: string;
}

export interface WasteLog {
  id: string;
  santriId: string;
  location: string;
  weight: number;
  type: 'organic' | 'non-organic';
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  items: { productId: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: string;
}
