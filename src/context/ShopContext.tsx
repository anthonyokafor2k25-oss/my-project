
import { createContext } from "react";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  badge?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ShopContextType {
  cartItems: CartItem[];
  cartCount: number;
  favoriteProducts: Product[];
  favoriteCount: number;
  compareProducts: Product[];

  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  decreaseQuantity: (productId: number) => void;

  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: number) => boolean;

  toggleCompare: (product: Product) => void;
  isCompared: (productId: number) => boolean;
}

export const ShopContext = createContext<
  ShopContextType | undefined
>(undefined);
