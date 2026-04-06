import { createContext, useContext, useState, useEffect } from 'react';

const BookingsContext = createContext(null);
const STORAGE_KEY = 'bookingstar_bookings';
const API = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api`;


export const BookingsProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('bookingstar_token');
    if (token) {
      fetch(`${API}/bookings`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => res.json())
      .then(d => { if (d.success) setBookings(d.bookings || []); })
      .catch(console.error);
    } else {
      setBookings([]);
    }
  }, []);

  const addBooking = (booking) => {
    const token = localStorage.getItem('bookingstar_token');
    if (!token) return;
    
    fetch(`${API}/bookings/loose`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(booking)
    })
    .then(res => res.json())
    .then(d => {
      if (d.success && d.booking) {
        setBookings(prev => [d.booking, ...prev]);
      }
    })
    .catch(console.error);
  };

  const clearBookings = () => setBookings([]);

  return (
    <BookingsContext.Provider value={{ bookings, addBooking, clearBookings }}>
      {children}
    </BookingsContext.Provider>
  );
};

export const useBookings = () => useContext(BookingsContext);
