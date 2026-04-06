import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { BalanceProvider } from './context/BalanceContext';
import { CartProvider } from './context/CartContext';
import { BookingsProvider } from './context/BookingsContext';
import { ToastProvider } from './context/ToastContext';

import Navbar from './components/common/Navbar';
import AuthModal from './components/common/AuthModal';
import HomePage from './pages/HomePage';
import MoviesPage from './pages/movies/MoviesPage';
import MovieDetailPage from './pages/movies/MovieDetailPage';
import MovieBookingPage from './pages/movies/MovieBookingPage';
import HotelsPage from './pages/hotels/HotelsPage';
import HotelDetailPage from './pages/hotels/HotelDetailPage';
import RestaurantsPage from './pages/restaurants/RestaurantsPage';
import RestaurantDetailPage from './pages/restaurants/RestaurantDetailPage';
import EventsPage from './pages/events/EventsPage';
import EventDetailPage from './pages/events/EventDetailPage';
import ProfilePage from './pages/ProfilePage';
import WalletPage from './pages/WalletPage';
import AdminPanel from './pages/AdminPanel';

import './index.css';

// Scroll to top on route change
function ScrollRestoration() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <BalanceProvider>
          <CartProvider>
            <BookingsProvider>
              <ToastProvider>
                <ScrollRestoration />
                <Navbar />
                <AuthModal />
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/movies" element={<MoviesPage />} />
                  <Route path="/movies/:id" element={<MovieDetailPage />} />
                  <Route path="/movies/booking/:session_id" element={<MovieBookingPage />} />
                  <Route path="/hotels" element={<HotelsPage />} />
                  <Route path="/hotels/:id" element={<HotelDetailPage />} />
                  <Route path="/restaurants" element={<RestaurantsPage />} />
                  <Route path="/restaurants/:id" element={<RestaurantDetailPage />} />
                  <Route path="/events" element={<EventsPage />} />
                  <Route path="/events/:id" element={<EventDetailPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/wallet" element={<WalletPage />} />
                  <Route path="/admin" element={<AdminPanel />} />
                </Routes>
              </ToastProvider>
            </BookingsProvider>
          </CartProvider>
        </BalanceProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
