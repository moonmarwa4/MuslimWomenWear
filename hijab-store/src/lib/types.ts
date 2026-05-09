export type Category = 'abayas' | 'modest-dresses' | 'prayer-wear' | 'matching-sets' | 'hijabs-accessories';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: Category;
  colors: ProductColor[];
  sizes: string[];
  images: string[];
  featured?: boolean;
  newArrival?: boolean;
  bestseller?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: ProductColor;
  selectedSize: string;
}

export interface CategoryInfo {
  slug: Category;
  name: string;
  description: string;
  image: string;
}
