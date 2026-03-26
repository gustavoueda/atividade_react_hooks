import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = useCallback((produto: any) => {
    setCart((prev) => [...prev, produto]);
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => {
     
      const index = [...prev].reverse().findIndex(item => item.id === id);
      if (index > -1) {
        const actualIndex = prev.length - 1 - index;
        const newCart = [...prev];
        newCart.splice(actualIndex, 1);
        return newCart;
      }
      return prev;
    });
  }, []);

  const totalValue = useMemo(() => {
    return cart.reduce((acc, item) => acc + (item.preco || 0), 0);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, totalValue }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);