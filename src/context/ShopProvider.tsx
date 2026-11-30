import {
  useState,
  type ReactNode,
} from "react";

import { ShopContext } from "./ShopContext";

interface ShopProviderProps {
  children: ReactNode;
}

function ShopProvider({ children }: ShopProviderProps) {
  const [cartCount, setCartCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);

  const addToCart = (quantity = 1) => {
    setCartCount((prev) => prev + quantity);
  };

  const removeFromCart = (quantity = 1) => {
    setCartCount((prev) => Math.max(0, prev - quantity));
  };

  const addToFavorites = () => {
    setFavoriteCount((prev) => prev + 1);
  };

  const removeFromFavorites = () => {
    setFavoriteCount((prev) => Math.max(0, prev - 1));
  };

  return (
    <ShopContext.Provider
      value={{
        cartCount,
        favoriteCount,
        addToCart,
        removeFromCart,
        addToFavorites,
        removeFromFavorites,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export default ShopProvider;