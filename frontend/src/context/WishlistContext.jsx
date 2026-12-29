import React, { createContext, useState, useEffect } from "react";

// 1. Initialize the Context
export const WishlistContext = createContext();

// 2. Build the Provider Component
export const WishlistProvider = ({ children }) => {
  // Directly grab the active session string if it exists in local state arrays
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [wishlist, setWishlist] = useState([]);

  // Namespace our local storage partition with the unique identity signature string
  const storageKey = user ? `wishlist_${user.id || user._id || user.username}` : null;

  // Track the custom event pipeline configured inside Login.jsx
  useEffect(() => {
    const handleAuthLifecycleChange = () => {
      const activeSessionUser = localStorage.getItem("user");
      setUser(activeSessionUser ? JSON.parse(activeSessionUser) : null);
    };

    // Attach listeners matching your layout navbar change triggers
    window.addEventListener("authChange", handleAuthLifecycleChange);
    return () => {
      window.removeEventListener("authChange", handleAuthLifecycleChange);
    };
  }, []);

  // Synchronize layout metrics whenever the key identity changes
  useEffect(() => {
    if (storageKey) {
      const savedWishlist = localStorage.getItem(storageKey);
      setWishlist(savedWishlist ? JSON.parse(savedWishlist) : []);
    } else {
      // Instantly wipe memory nodes the millisecond session key variables are dropped
      setWishlist([]);
    }
  }, [storageKey]);

  // Insert a clean object allocation safely inside localized storage scopes
  const addToWishlist = (book) => {
    if (!storageKey) return;

    setWishlist((prev) => {
      const exists = prev.find((item) => (item.id || item._id) === (book.id || book._id));
      if (exists) return prev;
      
      const updated = [...prev, book];
      localStorage.setItem(storageKey, JSON.stringify(updated));
      return updated;
    });
  };

  // Filter specific identifier markers out of user database collection arrays
  const removeFromWishlist = (bookId) => {
    if (!storageKey) return;

    setWishlist((prev) => {
      const updated = prev.filter((item) => (item.id || item._id) !== bookId);
      localStorage.setItem(storageKey, JSON.stringify(updated));
      return updated;
    });
  };

  // 🔄 THE FIX: Add the missing toggle handler your UI components are looking for
  const toggleWishlist = (book) => {
    if (!storageKey) return;
    
    const bookId = book.id || book._id;
    const isSaved = wishlist.some((item) => (item.id || item._id) === bookId);

    if (isSaved) {
      removeFromWishlist(bookId);
    } else {
      addToWishlist(book);
    }
  };

  return (
    <WishlistContext.Provider 
      value={{ 
        wishlist, 
        addToWishlist, 
        removeFromWishlist, 
        toggleWishlist // 👈 Exposed to the application tree
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};