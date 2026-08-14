import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const savedItems = localStorage.getItem("proshop-wishlist");
      return savedItems ? JSON.parse(savedItems) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("proshop-wishlist", JSON.stringify(items));
  }, [items]);

  function toggleWishlist(product) {
    setItems((currentItems) => {
      const exists = currentItems.some((item) => item.id === product.id);
      return exists
        ? currentItems.filter((item) => item.id !== product.id)
        : [...currentItems, product];
    });
  }

  function isWishlisted(productId) {
    return items.some((item) => item.id === productId);
  }

  return (
    <WishlistContext.Provider value={{ items, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within a WishlistProvider");
  return context;
}
