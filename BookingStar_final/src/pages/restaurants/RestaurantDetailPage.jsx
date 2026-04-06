import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// data import removed
import { useCart } from '../../context/CartContext';
import { useBalance } from '../../context/BalanceContext';
import { useBookings } from '../../context/BookingsContext';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/common/Loader';
import Footer from '../../components/common/Footer';

const FOOD_IMAGES = {
  'Холодные закуски': 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=300&q=80',
  'Горячее': 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=300&q=80',
  'Напитки': 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=300&q=80',
  'Десерты': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&q=80',
  'Супы': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&q=80',
  'Паста': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=300&q=80',
};
const DEFAULT_FOOD_IMG = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&q=80';

const Receipt = ({ restName, items, total, onClose }) => (
  <div className="receipt-overlay">
    <div className="receipt-box">
      <span className="receipt-checkmark">🍽</span>
      <h2 className="receipt-title">Заказ принят!</h2>
      <p className="receipt-sub">Приятного аппетита!</p>
      <div className="receipt-details">
        <div className="receipt-row">
          <span style={{ color: 'var(--muted)' }}>Ресторан</span>
          <span style={{ fontWeight: 600 }}>{restName}</span>
        </div>
        {items.slice(0, 3).map(item => (
          <div key={item.id} className="receipt-row">
            <span style={{ color: 'var(--muted)' }}>{item.name} × {item.qty}</span>
            <span>{(item.price * item.qty).toLocaleString()} ₸</span>
          </div>
        ))}
        {items.length > 3 && <div className="receipt-row"><span style={{ color: 'var(--muted)' }}>...ещё {items.length - 3} позиции</span></div>}
        <div className="receipt-row">
          <span>Итого</span>
          <span style={{ color: 'var(--rest-accent)' }}>{total.toLocaleString()} ₸</span>
        </div>
      </div>
      <button className="receipt-btn" style={{ background: 'var(--rest-accent)' }} onClick={onClose}>Закрыть</button>
    </div>
  </div>
);

const RestaurantDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { restaurantCart, addRestaurantItem, removeRestaurantItem, updateItemQty, clearRestaurantCart } = useCart();
  const { balance, deduct } = useBalance();
  const { addBooking } = useBookings();
  const { showToast } = useToast();
  const { user, setAuthModal } = useAuth();
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(null);
  const [receipt, setReceipt] = useState(null);

  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/restaurants/${id}`)
      .then(res => res.json())
      .then(d => { setRestaurant(d.restaurant); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (restaurant) setActiveCategory(Object.keys(restaurant.menu)[0]);
  }, [restaurant]);

  if (!restaurant) return (
    <div className="rest-page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p>Ресторан не найден.</p>
    </div>
  );

  const categories = restaurant && restaurant.menu ? Object.keys(restaurant.menu) : [];
  const items = activeCategory ? restaurant.menu[activeCategory] : [];
  const cartItems = restaurantCart.restaurantId === restaurant?._id ? restaurantCart.items : [];
  const cartTotal = cartItems.reduce((s, i) => s + (i.price || 800) * i.qty, 0);
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  const handlePay = () => {
    if (!user) { setAuthModal('login'); return; }
    if (cartItems.length === 0) { showToast('Добавьте блюда в корзину', 'error'); return; }
    const ok = deduct(cartTotal, `Ресторан: ${restaurant.name}`);
    if (!ok) { showToast('Недостаточно средств на балансе', 'error'); return; }
    addBooking({ type: 'restaurant', name: restaurant.name, detail: `${cartCount} блюд · ${cartItems.length} позиции`, amount: cartTotal });
    setReceipt({ restName: restaurant.name, items: cartItems, total: cartTotal });
    clearRestaurantCart();
  };

  return (
    <div className="rest-page">
      {receipt && <Receipt {...receipt} onClose={() => { setReceipt(null); navigate('/profile'); }} />}
      <main className="page-wrapper" style={{ background: 'var(--rest-bg)' }}>
        {loading ? <div style={{ paddingTop: 80 }}><Loader /></div> : (
          <>
            {/* HERO */}
            <div className="rest-detail-hero">
              <img src={restaurant.coverImage || restaurant.image} alt={restaurant.name} />
              <div className="rest-detail-hero__overlay" />
              <div className="rest-detail-hero__content">
                <div className="container">
                  <nav className="breadcrumb" style={{ marginBottom: 14 }}>
                    <a href="/restaurants" style={{ color: 'rgba(255,255,255,0.6)' }}>Рестораны</a>
                    <span style={{ color: 'rgba(255,255,255,0.3)' }}>›</span>
                    <span style={{ color: 'rgba(255,255,255,0.9)' }}>{restaurant.name}</span>
                  </nav>
                  <div style={{ display: 'flex', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
                    <span style={{ background: 'rgba(194,68,14,0.3)', border: '1px solid rgba(194,68,14,0.5)', color: '#FCA97B', padding: '4px 14px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 700 }}>
                      {restaurant.cuisine}
                    </span>
                    <span style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '4px 14px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 700 }}>
                      ★ {restaurant.rating}
                    </span>
                  </div>
                  <h1 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, marginBottom: 8 }}>{restaurant.name}</h1>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>📍 {restaurant.address} · Средний чек: {(restaurant.avgCheck || 0).toLocaleString()} ₸</p>
                </div>
              </div>
            </div>

            {/* MENU */}
            <section className="section section--rest">
              <div className="container">
                <div className="menu-layout">
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--rest-text)', fontSize: '1.6rem', marginBottom: 20 }}>
                      Меню <span style={{ color: 'var(--rest-accent)', fontStyle: 'italic' }}>{restaurant.name}</span>
                    </h2>

                    {/* Category pills */}
                    <div className="menu-categories">
                      {categories.map(cat => (
                        <button
                          key={cat}
                          className={`menu-cat-btn${activeCategory === cat ? ' active' : ''}`}
                          onClick={() => setActiveCategory(cat)}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Menu items */}
                    <div className="menu-grid">
                      {items.map((item, i) => {
                        const inCart = cartItems.find(c => c.id === item.id);
                        return (
                          <div key={item.id} className="menu-item fade-in-up" style={{ animationDelay: `${i * 0.05}s` }}>
                            <div className="menu-item__img">
                              <img
                                src={FOOD_IMAGES[activeCategory] || DEFAULT_FOOD_IMG}
                                alt={item.name}
                                loading="lazy"
                              />
                            </div>
                            <div className="menu-item__body">
                              <div className="menu-item__name">{item.name}</div>
                              <div className="menu-item__desc">{item.description}</div>
                              <div className="menu-item__footer">
                                <span className="menu-item__price">{item.price.toLocaleString()} ₸</span>
                                {inCart ? (
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <button className="rest-sidebar__qty-btn" onClick={() => updateItemQty(item._id || item.id, inCart.qty - 1)}>−</button>
                                    <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--rest-text)' }}>{inCart.qty}</span>
                                    <button className="rest-sidebar__qty-btn" style={{ background: 'var(--rest-accent)', color: '#fff', borderColor: 'var(--rest-accent)' }} onClick={() => addRestaurantItem(item, restaurant._id)}>+</button>
                                  </div>
                                ) : (
                                  <button className="btn-add" onClick={() => addRestaurantItem(item, restaurant._id)}>+</button>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cart sidebar */}
                  <div className="rest-sidebar">
                    <h3 className="rest-sidebar__title">
                      Корзина
                      {cartCount > 0 && <span className="rest-sidebar__badge">{cartCount}</span>}
                    </h3>

                    {cartItems.length > 0 ? (
                      <>
                        <div className="rest-sidebar__items">
                          {cartItems.map(item => (
                            <div key={item.id} className="rest-sidebar__item">
                              <span className="rest-sidebar__item-name">{item.name}</span>
                              <div className="rest-sidebar__qty">
                                <button className="rest-sidebar__qty-btn" onClick={() => updateItemQty(item.id, item.qty - 1)}>−</button>
                                <span className="rest-sidebar__qty-num">{item.qty}</span>
                                <button className="rest-sidebar__qty-btn" onClick={() => updateItemQty(item.id, item.qty + 1)}>+</button>
                              </div>
                              <span className="rest-sidebar__item-price">{(item.price * item.qty).toLocaleString()} ₸</span>
                            </div>
                          ))}
                        </div>
                        <div className="rest-sidebar__total">
                          <span className="rest-sidebar__total-label">Итого</span>
                          <span className="rest-sidebar__total-amount">{cartTotal.toLocaleString()} ₸</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--rest-muted)', textAlign: 'right', marginBottom: 14 }}>
                          Баланс: {balance.toLocaleString()} ₸
                        </div>
                        <button className="btn-rest-pay" onClick={handlePay} disabled={cartItems.length === 0}>
                          {!user ? '🔑 Войдите для оплаты' : `Оплатить ${cartTotal.toLocaleString()} ₸`}
                        </button>
                      </>
                    ) : (
                      <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--rest-muted)' }}>
                        <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: 12 }}>🛒</span>
                        <p style={{ fontSize: '0.875rem' }}>Добавьте блюда из меню</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default RestaurantDetailPage;
