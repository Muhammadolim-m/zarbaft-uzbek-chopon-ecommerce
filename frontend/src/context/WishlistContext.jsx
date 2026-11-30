import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);

  useEffect(() => {
    const loadWishlist = async () => {
      if (user) {
        try {
          const res = await api.get('/wishlist');
          setWishlistItems(res.data.products || []);
        } catch {
          setWishlistItems([]);
        }
      } else {
        try {
          const saved = localStorage.getItem('zarbaft_guest_wishlist');
          setWishlistItems(saved ? JSON.parse(saved) : []);
        } catch {
          setWishlistItems([]);
        }
      }
    };
    loadWishlist();
  }, [user]);

  const isInWishlist = (productId) => wishlistItems.some((p) => p._id === productId);

  const toggleWishlist = async (product) => {
    if (user) {
      const res = await api.post('/wishlist/toggle', { productId: product._id });
      setWishlistItems(res.data.products || []);
    } else {
      setWishlistItems((prev) => {
        const exists = prev.some((p) => p._id === product._id);
        const next = exists ? prev.filter((p) => p._id !== product._id) : [...prev, product];
        localStorage.setItem('zarbaft_guest_wishlist', JSON.stringify(next));
        return next;
      });
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlistItems, isInWishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
