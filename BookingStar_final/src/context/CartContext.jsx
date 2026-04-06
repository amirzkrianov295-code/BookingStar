import { createContext, useContext, useState } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [movieCart, setMovieCart] = useState({ seats: [], sessionInfo: null });
  const [restaurantCart, setRestaurantCart] = useState({ items: [], restaurantId: null });

  const addMovieSeat = (seat) => setMovieCart(c => ({ ...c, seats: [...c.seats, seat] }));
  const removeMovieSeat = (id) => setMovieCart(c => ({ ...c, seats: c.seats.filter(s => s.id !== id) }));
  const setSessionInfo = (info) => setMovieCart(c => ({ ...c, sessionInfo: info, seats: [] }));
  const clearMovieCart = () => setMovieCart({ seats: [], sessionInfo: null });

  const addRestaurantItem = (item, restaurantId) => {
    setRestaurantCart(c => {
      if (c.restaurantId && c.restaurantId !== restaurantId) return { items: [{ ...item, qty: 1 }], restaurantId };
      const existing = c.items.find(i => i.id === item.id);
      if (existing) return { ...c, items: c.items.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i) };
      return { restaurantId, items: [...c.items, { ...item, qty: 1 }] };
    });
  };
  const removeRestaurantItem = (id) => setRestaurantCart(c => ({ ...c, items: c.items.filter(i => i.id !== id) }));
  const updateItemQty = (id, qty) => {
    if (qty < 1) { removeRestaurantItem(id); return; }
    setRestaurantCart(c => ({ ...c, items: c.items.map(i => i.id === id ? { ...i, qty } : i) }));
  };
  const clearRestaurantCart = () => setRestaurantCart({ items: [], restaurantId: null });

  return (
    <CartContext.Provider value={{
      movieCart, addMovieSeat, removeMovieSeat, setSessionInfo, clearMovieCart,
      restaurantCart, addRestaurantItem, removeRestaurantItem, updateItemQty, clearRestaurantCart,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
