import { createContext } from "react";

export interface ShopContextType {
  cartCount: number;
  favoriteCount: number;

  addToCart: (quantity?: number) => void;
  removeFromCart: (quantity?: number) => void;

  addToFavorites: () => void;
  removeFromFavorites: () => void;
}

export const ShopContext = createContext<
  ShopContextType | undefined
>(undefined);