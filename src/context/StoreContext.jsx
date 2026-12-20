import { createContext, useContext, useEffect, useState } from 'react';
import { getProduct } from '../data/catalog';

const StoreContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch { return fallback; }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage('little-joys-cart', []).filter((item) => getProduct(item.id) && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99));
  const [wishlist, setWishlist] = useState(() => readStorage('little-joys-wishlist', []).filter((id) => getProduct(id)));
  const [notice, setNotice] = useState('');
  useEffect(() => { try { localStorage.setItem('little-joys-cart', JSON.stringify(cart)); } catch { /* Storage may be disabled. */ } }, [cart]);
  useEffect(() => { try { localStorage.setItem('little-joys-wishlist', JSON.stringify(wishlist)); } catch { /* Storage may be disabled. */ } }, [wishlist]);
  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(''), 3200);
    return () => clearTimeout(timer);
  }, [notice]);

  function addToCart(id, quantity = 1) {
    if (!getProduct(id)) return;
    setCart((current) => {
      const existing = current.find((item) => item.id === id);
      return existing ? current.map((item) => item.id === id ? { ...item, quantity: Math.min(99, item.quantity + quantity) } : item) : [...current, { id, quantity: Math.min(99, Math.max(1, quantity)) }];
    });
    setNotice('Added to your cart');
  }
  function updateQuantity(id, quantity) {
    setCart((current) => quantity <= 0 ? current.filter((item) => item.id !== id) : current.map((item) => item.id === id ? { ...item, quantity: Math.min(99, quantity) } : item));
  }
  function toggleWishlist(id) {
    const exists = wishlist.includes(id);
    setWishlist((current) => exists ? current.filter((item) => item !== id) : [...current, id]);
    setNotice(exists ? 'Removed from your wishlist' : 'Saved to your wishlist');
  }
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + getProduct(item.id).price * item.quantity, 0);
  return <StoreContext.Provider value={{ cart, wishlist, cartCount, total, addToCart, updateQuantity, toggleWishlist, notice }}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
