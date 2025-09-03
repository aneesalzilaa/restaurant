import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const storedCart = localStorage.getItem("cartItems");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product) => {
    const exist = cartItems.some(p => String(p.id) === String(product.id));

    if (exist) {
      toast.error(`المنتج "${product.name}" موجود بالفعل في السلة!`, {
        position: "top-right",
        autoClose: 2500,
      });
      return;
    }

    setCartItems(prev => [...prev, { ...product, quantity: 1 }]);
    toast.success(`تم إضافة "${product.name}" إلى السلة ✅`, {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(p => String(p.id) !== String(id)));
    toast.info("تمت إزالة المنتج من السلة 🗑️", {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const updateQuantity = (id, delta) => {
    setCartItems(prev =>
      prev.map(p =>
        String(p.id) === String(id)
          ? { ...p, quantity: Math.max(1, p.quantity + delta) }
          : p
      )
    );
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
};
