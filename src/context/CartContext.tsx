import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Product, PRODUCTS } from '../data/products';

interface CartItem extends Product {
  quantity: number;
}

interface Coupon {
  code: string;
  discount: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  totalPrice: number;
  subtotal: number;
  tax: number;
  discount: number;
  recentlyViewed: Product[];
  addToRecentlyViewed: (product: Product) => void;
  recommendedProducts: Product[];
  appliedCoupons: Coupon[];
  applyCoupon: (code: string) => boolean;
  removeCoupon: (code: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const AVAILABLE_COUPONS: Coupon[] = [
  { code: 'QA10', discount: 0.1 },
  { code: 'WELCOME20', discount: 0.2 },
  { code: 'BUGHUNTER', discount: 0.5 }
];

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [appliedCoupons, setAppliedCoupons] = useState<Coupon[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('qa_shop_cart');
    const savedRecent = localStorage.getItem('qa_shop_recent');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedRecent) setRecentlyViewed(JSON.parse(savedRecent));
  }, []);

  useEffect(() => {
    localStorage.setItem('qa_shop_cart', JSON.stringify(cart));
    localStorage.setItem('qa_shop_recent', JSON.stringify(recentlyViewed));
  }, [cart, recentlyViewed]);

  const addToCart = (product: Product) => {
    setCart(prev => [...prev, { ...product, quantity: 1 }]);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const index = prev.findIndex(item => item.id === productId);
      if (index !== -1) {
        const newCart = [...prev];
        newCart.splice(index, 1);
        return newCart;
      }
      return prev;
    });
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupons([]);
  };

  const addToRecentlyViewed = (product: Product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 5);
    });
  };

  const applyCoupon = (code: string) => {
    const coupon = AVAILABLE_COUPONS.find(c => c.code === code);
    if (coupon) {
      // Intentional Bug: Coupon applies multiple times (not checking if already applied)
      setAppliedCoupons(prev => [...prev, coupon]);
      return true;
    }
    return false;
  };

  const removeCoupon = (code: string) => {
    setAppliedCoupons(prev => prev.filter(c => c.code !== code));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const discount = appliedCoupons.reduce((sum, c) => sum + (subtotal * c.discount), 0);
  const tax = (subtotal - discount) * 0.08;
  const totalPrice = subtotal - discount + tax;

  const recommendedProducts = useMemo(() => {
    if (cart.length === 0) return PRODUCTS.slice(0, 4);
    const categories = Array.from(new Set(cart.map(item => item.category)));
    return PRODUCTS.filter(p => categories.includes(p.category) && !cart.some(c => c.id === p.id)).slice(0, 4);
  }, [cart]);

  return (
    <CartContext.Provider value={{ 
      cart, addToCart, removeFromCart, clearCart, 
      totalPrice, subtotal, tax, discount,
      recentlyViewed, addToRecentlyViewed, recommendedProducts,
      appliedCoupons, applyCoupon, removeCoupon
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
