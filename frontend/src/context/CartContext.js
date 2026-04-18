// src/context/CartContext.js
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

const getStorageKey = (user) => {
  const userKey = user?.id || user?.email;
  return userKey ? `tc_cart_${userKey}` : 'tc_cart_guest';
};

const readCart = (storageKey) => {
  try {
    const savedCart = localStorage.getItem(storageKey);
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const { user, loading: authLoading } = useAuth();
  const storageKey = useMemo(() => getStorageKey(user), [user?.id, user?.email]);

  const [items, setItems] = useState([]);
  const [activeStorageKey, setActiveStorageKey] = useState(null);

  useEffect(() => {
    if (authLoading) return;

    setItems(readCart(storageKey));
    setActiveStorageKey(storageKey);
  }, [authLoading, storageKey]);

  useEffect(() => {
    if (authLoading || activeStorageKey !== storageKey) return;

    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [authLoading, activeStorageKey, storageKey, items]);

  const addToCart = useCallback((product, quantity = 1) => {
    if (!product?._id || quantity < 1) return;

    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.product._id === product._id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.product._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...currentItems, { product, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setItems((currentItems) => currentItems.filter((item) => item.product._id !== productId));
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.product._id === productId
          ? { ...item, quantity }
          : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getItemQuantity = useCallback(
    (productId) => items.find((item) => item.product._id === productId)?.quantity || 0,
    [items]
  );

  const hasItem = useCallback(
    (productId) => items.some((item) => item.product._id === productId),
    [items]
  );

  const cartCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.product.price * item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        cartCount,
        subtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getItemQuantity,
        hasItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};