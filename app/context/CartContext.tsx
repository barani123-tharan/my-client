"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '../data/products';

export interface Customizations {
  material?: string;
  customText?: string;
  instructions?: string;
}

export interface CartItem {
  id: string; // Unique ID for cart item to handle same product with different customizations
  product: Product;
  quantity: number;
  customizations?: Customizations;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, customizations?: Customizations) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product, customizations?: Customizations) => {
    setCart(prev => {
      // Create a unique ID based on product ID and serialized customizations
      const customString = customizations ? JSON.stringify(customizations) : '';
      const cartItemId = `${product.id}-${customString}`;

      const existingIndex = prev.findIndex(item => item.id === cartItemId);
      if (existingIndex >= 0) {
        const newCart = [...prev];
        newCart[existingIndex].quantity += 1;
        return newCart;
      }
      return [...prev, { id: cartItemId, product, quantity: 1, customizations }];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.product.discountedPrice * item.quantity), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
