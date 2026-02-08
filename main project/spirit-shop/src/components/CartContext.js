import React, { createContext, useState, useCallback, useEffect } from 'react';
import { getCartByUserId, addToCart, removeFromCart } from '../api';
import { useAuth } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const auth = useAuth();
  const user = auth?.user || null;

  const [cart, setCart] = useState([]);

  const refetchCart = useCallback(async () => {
    if (!user) {
      setCart([]);
      return;
    }
    try {
      const items = await getCartByUserId(user.id);
      const sorted = items
        .map(item => ({
          productId: item.product_id,
          quantity: item.quantity,
          createdAt: item.created_at
        }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setCart(sorted);
    } catch (err) {
      console.error('Failed to fetch cart', err);
      setCart([]);
    }
  }, [user]);

  useEffect(() => {
    refetchCart();
  }, [refetchCart]);

  const addToCartLocal = async (productId, quantity = 1) => {
    if (!user) return;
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
      await addToCart({ user_id: user.id, product_id: productId, quantity });
    } catch (err) {
      console.error('Failed to add to cart', err);
      await refetchCart();
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (!user) return;

    const prevQuantity = cart.find(item => item.productId === productId).quantity;

    setCart(prev => {
      if (newQuantity <= 0) {
        return prev.filter(item => item.productId !== productId);
      }
      return prev.map(item =>
        item.productId === productId
          ? { ...item, quantity: newQuantity }
          : item
      );
    });

    try {
      if (newQuantity <= 0) {
        await removeFromCart(user.id, productId);
      } else {
        await addToCart({ user_id: user.id, product_id: productId, quantity: newQuantity - prevQuantity });
      }
    } catch (err) {
      console.error('Failed to update cart', err);
      await refetchCart();
    }
  };

  const removeFromCartLocal = async (productId) => {
    if (!user) return;
    setCart(prev => prev.filter(item => item.productId !== productId));
    try {
      await removeFromCart(user.id, productId);
    } catch (err) {
      console.error('Failed to remove from cart', err);
      await refetchCart();
    }
  };

  const clearCart = () => setCart([]);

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