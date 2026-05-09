export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: Category;
  images: string[];
  colors: string[];
  sizes: string[];
  description: string;
  features: string[];
  badge?: string;
  isNew?: boolean;
  isSoldOut?: boolean;
  rating: number;
  reviewCount: number;
}

export type Category =
  | "abayas"
  | "hijabs"
  | "khimars"
  | "jilbabs"
  | "dresses"
  | "sets"
  | "accessories"
  | "new-arrivals"
  | "sale";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  productName: string;
}

export interface CategoryInfo {
  slug: Category;
  name: string;
  description: string;
  image: string;
}
