import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // ➕ ADD TO CART
  const addToCart = (book) => {
    const existing = cart.find((item) => item.id === book.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === book.id
            ? { ...item, qty: item.qty + (book.qty || 1) }
            : item
        )
      );
    } else {
      setCart([...cart, { ...book, qty: book.qty || 1 }]);
    }
  };

  // ❌ REMOVE ITEM
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // 🔼 INCREASE
  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  };

  // 🔽 DECREASE
  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart, // ⭐ IMPORTANT FIX (now Checkout remove works perfectly)
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}