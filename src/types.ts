export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
}

export type Page = 'home' | 'shop' | 'about' | 'reviews' | 'contact';
