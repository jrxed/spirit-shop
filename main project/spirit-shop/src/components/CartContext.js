import React, { createContext, useState, useCallback, useEffect } from 'react';
import { getCartByUserId, addToCart, removeFromCart } from '../api';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const userId = 1;

  const refetchCart = useCallback(async () => {
    try {
      const items = await getCartByUserId(userId);
      const sorted = items
        .map(item => ({
          productId: item.product_id,
          quantity: item.quantity,
          createdAt: item.created_at
        }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setCart(sorted);
    } catch (err) {
      console.error('Failed to fetch cart');
    }
  }, []);

  useEffect(() => {
    refetchCart();
  }, [refetchCart]);

  const addToCartLocal = async (productId, quantity) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.productId === productId);
      if (existingItem) {
        return prev.map(item =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prev, { 
          productId, 
          quantity, 
          createdAt: new Date().toISOString() 
        }];
      }
    });
    
    try {
      await addToCart({ user_id: userId, product_id: productId, quantity });
    } catch (err) {
      console.error('Failed to add to cart');
      await refetchCart();
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    setCart(prev => {
      if (newQuantity <= 0) {
        return prev.filter(item => item.productId !== productId);
      } else {
        return prev.map(item =>
          item.productId === productId
            ? { ...item, quantity: newQuantity }
            : item
        );
      }
    });
    
    try {
      if (newQuantity <= 0) {
        await removeFromCart(userId, productId);
      } else {
        await addToCart({ user_id: userId, product_id: productId, quantity: newQuantity });
      }
    } catch (err) {
      console.error('Failed to update cart');
      await refetchCart();
    }
  };

  const removeFromCartLocal = async (productId) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
    
    try {
      await removeFromCart(userId, productId);
    } catch (err) {
      console.error('Failed to remove from cart');
      await refetchCart();
    }
  };

  const clearCart = async () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ 
      cart, 
      addToCart: addToCartLocal, 
      updateQuantity, 
      removeFromCart: removeFromCartLocal, 
      refetchCart, 
      clearCart 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;