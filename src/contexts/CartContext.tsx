import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { Product, CartItem } from '../types';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product) => Promise<boolean>;
  addToCartWithQuantity: (product: Product, quantity: number) => Promise<boolean>;
  removeFromCart: (productId: string) => void;
  increaseQuantity: (productId: string) => Promise<boolean>;
  decreaseQuantity: (productId: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemsCount: () => number;
  isLoading: boolean;
  error: string | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = '@guitar_shop_cart';
const MAX_QUANTITY = 99;

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load cart on mount
  useEffect(() => {
    loadCart();
  }, []);

  // Save cart whenever it changes
  useEffect(() => {
    if (!isLoading) {
      saveCart();
    }
  }, [cartItems, isLoading]);

  const loadCart = async () => {
    try {
      setIsLoading(true);
      const savedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
      setError(null);
    } catch (err) {
      console.error('Error loading cart:', err);
      setError('Failed to load cart');
    } finally {
      setIsLoading(false);
    }
  };

  const saveCart = async () => {
    try {
      await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
      setError(null);
    } catch (err) {
      console.error('Error saving cart:', err);
      setError('Failed to save cart');
    }
  };

  const addToCart = async (product: Product): Promise<boolean> => {
    try {
      let success = false;
      
      setCartItems((prevItems) => {
        const existingItem = prevItems.find((item) => item.id === product.id);
        
        if (existingItem) {
          // Check if we're at max quantity
          if (existingItem.quantity >= MAX_QUANTITY) {
            setError(`Maximum quantity (${MAX_QUANTITY}) reached for this item`);
            return prevItems;
          }
          
          success = true;
          return prevItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
              : item
          );
        }
        
        success = true;
        return [...prevItems, { ...product, quantity: 1 }];
      });

      if (success) {
        // Haptic feedback on success
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        setError(null);
      }
      
      return success;
    } catch (err) {
      console.error('Error adding to cart:', err);
      setError('Failed to add item to cart');
      return false;
    }
  };

  const addToCartWithQuantity = async (product: Product, quantity: number): Promise<boolean> => {
    try {
      if (quantity <= 0) {
        setError('Quantity must be greater than 0');
        return false;
      }

      let success = false;

      setCartItems((prevItems) => {
        const existingItem = prevItems.find((item) => item.id === product.id);
        
        if (existingItem) {
          const newQuantity = Math.min(existingItem.quantity + quantity, MAX_QUANTITY);
          
          if (newQuantity === existingItem.quantity) {
            setError(`Maximum quantity (${MAX_QUANTITY}) reached for this item`);
            return prevItems;
          }
          
          success = true;
          return prevItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: newQuantity }
              : item
          );
        }
        
        success = true;
        const newQuantity = Math.min(quantity, MAX_QUANTITY);
        return [...prevItems, { ...product, quantity: newQuantity }];
      });

      if (success) {
        // Stronger haptic for batch add
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setError(null);
      }

      return success;
    } catch (err) {
      console.error('Error adding to cart:', err);
      setError('Failed to add items to cart');
      return false;
    }
  };

  const removeFromCart = async (productId: string) => {
    try {
      setCartItems((prevItems) =>
        prevItems.filter((item) => item.id !== productId)
      );
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setError(null);
    } catch (err) {
      console.error('Error removing from cart:', err);
      setError('Failed to remove item');
    }
  };

  const increaseQuantity = async (productId: string): Promise<boolean> => {
    try {
      let success = false;
      
      setCartItems((prevItems) => {
        const item = prevItems.find((item) => item.id === productId);
        
        if (item && item.quantity >= MAX_QUANTITY) {
          setError(`Maximum quantity (${MAX_QUANTITY}) reached`);
          return prevItems;
        }
        
        success = true;
        return prevItems.map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
            : item
        );
      });

      if (success) {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setError(null);
      }

      return success;
    } catch (err) {
      console.error('Error increasing quantity:', err);
      setError('Failed to update quantity');
      return false;
    }
  };

  const decreaseQuantity = async (productId: string) => {
    try {
      setCartItems((prevItems) => {
        const item = prevItems.find((item) => item.id === productId);
        
        if (item && item.quantity === 1) {
          return prevItems.filter((item) => item.id !== productId);
        }
        
        return prevItems.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      });
      
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setError(null);
    } catch (err) {
      console.error('Error decreasing quantity:', err);
      setError('Failed to update quantity');
    }
  };

  const clearCart = async () => {
    try {
      setCartItems([]);
      await AsyncStorage.removeItem(CART_STORAGE_KEY);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setError(null);
    } catch (err) {
      console.error('Error clearing cart:', err);
      setError('Failed to clear cart');
    }
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        addToCartWithQuantity,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        getCartTotal,
        getCartItemsCount,
        isLoading,
        error,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};