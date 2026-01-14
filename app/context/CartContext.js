'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { formatPrice } from '../lib/templates';

const CartContext = createContext({});

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('webru_cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error loading cart:', e);
      }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('webru_cart', JSON.stringify(items));
    window.dispatchEvent(new Event('cartChange'));
  }, [items]);

  // Add item to cart
  const addItem = (template) => {
    setItems(prev => {
      // Check if already in cart
      const exists = prev.find(item => item.slug === template.slug);
      if (exists) {
        return prev; // Don't add duplicates for templates
      }
      
      return [...prev, {
        id: Date.now().toString(),
        slug: template.slug,
        name: template.name,
        price: template.price,
        originalPrice: template.originalPrice,
        category: template.category,
        badge: template.badge,
        addedAt: new Date().toISOString()
      }];
    });
    
    // Open cart drawer
    setIsOpen(true);
  };

  // Remove item from cart
  const removeItem = (itemId) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
  };

  // Clear cart
  const clearCart = () => {
    setItems([]);
  };

  // Check if template is in cart
  const isInCart = (slug) => {
    return items.some(item => item.slug === slug);
  };

  // Calculate totals
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const originalTotal = items.reduce((sum, item) => sum + (item.originalPrice || item.price), 0);
  const savings = originalTotal - subtotal;
  const itemCount = items.length;

  // Toggle cart drawer
  const toggleCart = () => setIsOpen(prev => !prev);
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  return (
    <CartContext.Provider value={{
      items,
      itemCount,
      subtotal,
      originalTotal,
      savings,
      isOpen,
      addItem,
      removeItem,
      clearCart,
      isInCart,
      toggleCart,
      openCart,
      closeCart,
      formatPrice
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
