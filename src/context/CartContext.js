import React, { createContext, useState } from 'react';

// 1. Context yaratish
export const CartContext = createContext();

// 2. Provider yaratish
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]); // Sevimlilar uchun yangi holat

  // === SAVAT (CART) MANTIQI ===
  const addToCart = (product) => {
    setCart((prevCart) => {
      const isExist = prevCart.find(item => item.id === product.id);
      if (isExist) {
        return prevCart.map(item =>
          item.id === product.id 
            ? { ...item, quantity: (item.quantity || 1) + 1 } 
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== productId)); // setCart ishlatildi
  };

  const updateQuantity = (id, amount) => {
    setCart((prevCart) => 
      prevCart.map(item =>
        item.id === id 
          ? { ...item, quantity: Math.max(1, (item.quantity || 1) + amount) } 
          : item
      )
    ); // cart va setCart ishlatildi
  };







  

  // === SEVIMLILAR (WISHLIST) MANTIQI ===
  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const isExist = prevWishlist.find(item => item.id === product.id);
      if (isExist) {
        // Agar allaqachon sevimlilarda bo'lsa, o'chirib tashlaydi
        return prevWishlist.filter(item => item.id !== product.id);
      }
      // Agar bo'lmasa, sevimlilarga qo'shadi
      return [...prevWishlist, product];
    });
  };

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      wishlist, 
      toggleWishlist 
    }}>
      {children}
    </CartContext.Provider>
  );
};