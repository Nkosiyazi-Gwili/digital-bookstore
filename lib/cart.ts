'use client';

import { Product, CartItem, Cart } from '../types';

const CART_STORAGE_KEY = 'digital-bookstore-cart';

export const getCart = (): Cart => {
  if (typeof window === 'undefined') {
    return { items: [], total: 0 };
  }
  
  const stored = localStorage.getItem(CART_STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return { items: [], total: 0 };
};

export const saveCart = (cart: Cart): void => {
  if (typeof window === 'undefined') return;
  
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
};

export const addToCart = (product: Product, quantity: number = 1): Cart => {
  const cart = getCart();
  const existingItemIndex = cart.items.findIndex(item => item.product.id === product.id);
  
  if (existingItemIndex > -1) {
    cart.items[existingItemIndex].quantity += quantity;
  } else {
    cart.items.push({ product, quantity });
  }
  
  cart.total = calculateTotal(cart.items);
  saveCart(cart);
  return cart;
};

export const removeFromCart = (productId: string): Cart => {
  const cart = getCart();
  cart.items = cart.items.filter(item => item.product.id !== productId);
  cart.total = calculateTotal(cart.items);
  saveCart(cart);
  return cart;
};

export const updateQuantity = (productId: string, quantity: number): Cart => {
  const cart = getCart();
  const item = cart.items.find(item => item.product.id === productId);
  
  if (item) {
    if (quantity <= 0) {
      return removeFromCart(productId);
    }
    item.quantity = quantity;
  }
  
  cart.total = calculateTotal(cart.items);
  saveCart(cart);
  return cart;
};

export const clearCart = (): Cart => {
  const cart: Cart = { items: [], total: 0 };
  saveCart(cart);
  return cart;
};

const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => {
    const price = item.product.price * (1 - item.product.discount);
    return total + (price * item.quantity);
  }, 0);
};