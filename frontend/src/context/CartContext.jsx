import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const CartContext = createContext(null);

export const getEffectivePrice = (product) => {
  if (!product) return 0;
  if (product.discountPrice && product.discountPrice > 0 && product.discountPrice < product.price) {
    return Number(product.discountPrice);
  }
  return Number(product.price || 0);
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('zarbaft_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('zarbaft_cart', JSON.stringify(items));
  }, [items]);

  // Sync cart item prices & stock with live MongoDB products so admin price edits appear immediately
  const syncCartWithServer = useCallback(async () => {
    if (items.length === 0) return;
    try {
      const res = await api.get('/products?limit=100');
      const liveProducts = res.data.products || [];
      const map = new Map(liveProducts.map((p) => [p._id, p]));

      setItems((prev) =>
        prev
          .map((item) => {
            const live = map.get(item.productId);
            if (!live || !live.isActive) return null;
            return {
              ...item,
              name: live.name,
              price: live.price,
              discountPrice: live.discountPrice,
              image: live.images?.[0]?.url || item.image,
              stock: live.stock,
              quantity: Math.min(item.quantity, Math.max(1, live.stock)),
            };
          })
          .filter(Boolean)
      );
    } catch {
      // Keep existing cart if offline
    }
  }, [items.length]);

  const addToCart = (product, quantity = 1, size = '', color = '') => {
    setItems((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product._id && i.size === size && i.color === color
      );
      if (idx > -1) {
        const updated = [...prev];
        const nextQty = Math.min(product.stock, updated[idx].quantity + quantity);
        updated[idx] = {
          ...updated[idx],
          quantity: nextQty,
          price: product.price,
          discountPrice: product.discountPrice,
          stock: product.stock,
          image: product.images?.[0]?.url || updated[idx].image,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product._id,
          name: product.name,
          price: product.price,
          discountPrice: product.discountPrice,
          image: product.images?.[0]?.url || '',
          stock: product.stock,
          quantity: Math.min(product.stock, quantity),
          size,
          color,
        },
      ];
    });
  };

  const updateQuantity = (productId, size, color, quantity) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.productId === productId && item.size === size && item.color === color) {
          const clamped = Math.max(1, Math.min(item.stock || 99, quantity));
          return { ...item, quantity: clamped };
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId, size, color) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.size === size && item.color === color)
      )
    );
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((sum, item) => sum + getEffectivePrice(item) * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        syncCartWithServer,
        subtotal,
        totalCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
