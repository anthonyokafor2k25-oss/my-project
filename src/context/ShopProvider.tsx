
import {
  useState,
  type ReactNode,
} from "react";

import {
  ShopContext,
  type Product,
  type CartItem,
} from "./ShopContext";

interface ShopProviderProps {
  children: ReactNode;
}

function ShopProvider({ children }: ShopProviderProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favoriteProducts, setFavoriteProducts] = useState<Product[]>([]);
  const [compareProducts, setCompareProducts] = useState<Product[]>([]);

  // Calculate total quantity in cart
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate total favorites
  const favoriteCount = favoriteProducts.length;

  // Add product to cart
  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingProduct = prev.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Remove product completely from cart
  const removeFromCart = (productId: number) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== productId)
    );
  };

  // Reduce product quantity by one
  const decreaseQuantity = (productId: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Add or remove favorite
  const toggleFavorite = (product: Product) => {
    setFavoriteProducts((prev) => {
      const exists = prev.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return prev.filter(
          (item) => item.id !== product.id
        );
      }

      return [...prev, product];
    });
  };

  // Check if product is favorited
  const isFavorite = (productId: number) =>
    favoriteProducts.some((item) => item.id === productId);

  // Add or remove comparison
  const toggleCompare = (product: Product) => {
    setCompareProducts((prev) => {
      const exists = prev.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return prev.filter(
          (item) => item.id !== product.id
        );
      }

      return [...prev, product];
    });
  };

  // Check if product is being compared
  const isCompared = (productId: number) =>
    compareProducts.some((item) => item.id === productId);

  return (
    <ShopContext.Provider
      value={{
        cartItems,
        cartCount,
        favoriteProducts,
        favoriteCount,
        compareProducts,
        addToCart,
        removeFromCart,
        decreaseQuantity,
        toggleFavorite,
        isFavorite,
        toggleCompare,
        isCompared,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export default ShopProvider;
