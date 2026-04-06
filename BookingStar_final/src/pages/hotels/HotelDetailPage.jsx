import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
// data import removed
import { useBalance } from '../../context/BalanceContext';
import { useBookings } from '../../context/BookingsContext';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import Loader from '../../components/common/Loader';
import Footer from '../../components/common/Footer';

const AMENITY_ICONS = {
  'Wi-Fi': '📶', 'Парковка': '🅿️', 'Завтрак': '☕', 'Спа': '💆',
  'Бассейн': '🏊', 'Фитнес': '🏋️', 'Ресторан': '🍽', 'Бар': '🍸',
  'Аквапарк': '🌊', 'Хаммам': '🛁', 'Трансфер': '🚐', 'Консьерж': '🔑',
  '5 ресторанов': '🍴', 'Бизнес-центр': '💼',
};

const roomImages = [
  'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80',
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&q=80',
  'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&q=80',
  'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&q=80',
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&q=80',
  'https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=400&q=80',
];

const Receipt = ({ hotelName, rooms, nights, total, onClose }) => (
  <div className="receipt-overlay">
    <div className="receipt-box">
      <span className="receipt-checkmark">🏨</span>
      <h2 className="receipt-title">Отель забронирован!</h2>
      <p className="receipt-sub">Ждём вас!</p>
      <div className="receipt-details">
        <div className="receipt-row">
          <span style={{ color: 'var(--muted)' }}>Отель</span>
          <span style={{ fontWeight: 600 }}>{hotelName}</span>
        </div>
        <div className="receipt-row">
          <span style={{ color: 'var(--muted)' }}>Номера</span>
          <span>{rooms}</span>
        </div>
        <div className="receipt-row">
          <span style={{ color: 'var(--muted)' }}>Ночей</span>
          <span>{nights}</span>
        </div>
        <div className="receipt-row">
          <span>Итого</span>
          <span style={{ color: 'var(--hot-accent)' }}>{total.toLocaleString()} ₸</span>
        </div>
      </div>
      <button className="receipt-btn" style={{ background: 'var(--hot-accent)' }} onClick={onClose}>Закрыть</button>
    </div>
  </div>
);

const HotelDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { balance, deduct } = useBalance();
  const { addBooking } = useBookings();
  const { showToast } = useToast();
  const { user, setAuthModal } = useAuth();
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [roomQtys, setRoomQtys] = useState({});
  const [nights, setNights] = useState(1);
  const [receipt, setReceipt] = useState(null);

  const [hotel, setHotel] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/hotels/${id}`)
      .then(res => res.json())
      .then(d => { setHotel(d.hotel); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  if (!hotel) return <div className="hotel-page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p>Отель не найден.</p></div>;

  const adjustQty = (type, delta) => {
    setRoomQtys(prev => {
      const curr = prev[type] || 0;
      return { ...prev, [type]: Math.max(0, curr + delta) };
    });
  };

  const totalRooms = Object.values(roomQtys).reduce((a, b) => a + b, 0);
  const totalPerNight = hotel.rooms.reduce((sum, r) => sum + (roomQtys[r.type] || 0) * r.price, 0);
  const grandTotal = totalPerNight * nights;

  const handleBook = () => {
    if (!user) { setAuthModal('login'); return; }
    if (totalRooms === 0) { showToast('Выберите хотя бы один номер', 'error'); return; }
    const ok = deduct(grandTotal, `Отель: ${hotel.name}`);
    if (!ok) { showToast('Недостаточно средств на балансе', 'error'); return; }
    const roomsLabel = (hotel.rooms || []).filter(r => roomQtys[r.type] > 0).map(r => `${r.type}×${roomQtys[r.type]}`).join(', ');
    addBooking({ type: 'hotel', name: hotel.name, detail: `${totalRooms} номер · ${nights} ночей`, amount: grandTotal });
    setReceipt({ hotelName: hotel.name, rooms: roomsLabel, nights, total: grandTotal });
    setRoomQtys({});
  };

  return (
    <div className="hotel-page">
      {receipt && <Receipt {...receipt} onClose={() => { setReceipt(null); navigate('/profile'); }} />}
      <main className="page-wrapper" style={{ background: 'var(--hot-bg)' }}>
        {loading ? <div style={{ paddingTop: 80 }}><Loader /></div> : (
          <>
            {/* HERO */}
            <div className="hotel-detail-hero">
              <img src={hotel.images[activeImg]} alt={hotel.name} />
              <div className="hotel-detail-hero__overlay" />
              <div className="hotel-detail-hero__content">
                <div className="container">
                  <nav className="breadcrumb" style={{ marginBottom: 16 }}>
                    <a href="/hotels" style={{ color: 'rgba(255,255,255,0.6)' }}>Отели</a>
                    <span style={{ color: 'rgba(255,255,255,0.3)' }}>›</span>
                    <span style={{ color: 'rgba(255,255,255,0.9)' }}>{hotel.name}</span>
                  </nav>
                  <div style={{ display: 'flex', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
                    <span style={{ background: 'rgba(181,137,42,0.3)', border: '1px solid rgba(181,137,42,0.5)', color: '#F5D78C', padding: '4px 14px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 700 }}>
                      {'★'.repeat(hotel.stars)}
                    </span>
                    <span style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '4px 14px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 700 }}>
                      {hotel.rating} ★
                    </span>
                  </div>
                  <h1 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, marginBottom: 8 }}>{hotel.name}</h1>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem' }}>📍 {hotel.location}</p>
                </div>
              </div>
              {/* Thumbnail row */}
              <div style={{ position: 'absolute', bottom: 16, right: 20, display: 'flex', gap: 8 }}>
                {(hotel.images || []).map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} style={{
                    width: 60, height: 44, borderRadius: 8, overflow: 'hidden',
                    border: i === activeImg ? '2px solid var(--hot-accent2)' : '2px solid transparent',
                    transition: 'all 0.2s',
                  }}>
                    <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </div>

            {/* CONTENT */}
            <section className="section section--hotel">
              <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 310px', gap: 40, alignItems: 'start' }}>
                  <div>
                    {/* Description */}
                    <p style={{ color: 'var(--hot-muted)', lineHeight: 1.85, fontSize: '0.95rem', marginBottom: 32 }}>{hotel.description}</p>

                    {/* Amenities */}
                    <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--hot-text)', fontSize: '1.3rem', marginBottom: 16 }}>Удобства</h3>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40 }}>
                      {(hotel.amenities || []).map(a => (
                        <span key={a} className="amenity-tag">
                          {AMENITY_ICONS[a] || '✓'} {a}
                        </span>
                      ))}
                    </div>

                    {/* Rooms */}
                    <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--hot-text)', fontSize: '1.3rem', marginBottom: 20 }}>Выбор номера</h3>
                    <div className="rooms-grid">
                      {(hotel.rooms || []).map((room, i) => {
                        const qty = roomQtys[room.type] || 0;
                        const avail = room.available - qty;
                        return (
                          <div key={room.type} className="room-card">
                            <div className="room-card__img">
                              <img src={roomImages[i % roomImages.length]} alt={room.type} />
                            </div>
                            <div className="room-card__body">
                              <div className="room-card__name">{room.type}</div>
                              <div className="room-card__info">
                                <span>📐 {room.size}</span>
                                <span>🛏 {room.beds}</span>
                              </div>
                              <div className={`room-card__avail ${avail > 3 ? 'available' : avail > 0 ? 'few' : 'none'}`}>
                                {avail > 0 ? `${avail} номеров свободно` : 'Нет мест'}
                              </div>
                              <div className="room-card__footer">
                                <div>
                                  <span className="room-card__price">{room.price.toLocaleString()} ₸</span>
                                  <span style={{ fontSize: '0.72rem', color: 'var(--hot-muted)' }}> /ночь</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                  {qty > 0 && <>
                                    <button className="rest-sidebar__qty-btn" onClick={() => adjustQty(room.type, -1)}>−</button>
                                    <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--hot-text)' }}>{qty}</span>
                                  </>}
                                  <button
                                    className="btn-hotel-book"
                                    disabled={avail === 0}
                                    onClick={() => adjustQty(room.type, 1)}
                                  >
                                    {qty > 0 ? 'Ещё' : 'Добавить'}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Booking sidebar */}
                  <div style={{
                    background: 'var(--hot-surface)', border: '1.5px solid var(--hot-border)',
                    borderRadius: 'var(--radius-xl)', padding: 28, position: 'sticky', top: 88,
                  }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', color: 'var(--hot-text)', fontSize: '1.2rem', marginBottom: 20 }}>Бронирование</h3>

                    <div style={{ marginBottom: 20 }}>
                      <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--hot-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 10 }}>
                        Количество ночей
                      </label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <button className="rest-sidebar__qty-btn" onClick={() => setNights(n => Math.max(1, n - 1))}>−</button>
                        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--hot-text)', minWidth: 32, textAlign: 'center' }}>{nights}</span>
                        <button className="rest-sidebar__qty-btn" onClick={() => setNights(n => n + 1)}>+</button>
                        <span style={{ fontSize: '0.8rem', color: 'var(--hot-muted)' }}>{nights === 1 ? 'ночь' : nights < 5 ? 'ночи' : 'ночей'}</span>
                      </div>
                    </div>

                    <div style={{ height: '1px', background: 'var(--hot-border)', marginBottom: 16 }} />

                    {totalRooms > 0 ? (
                      <>
                        <div style={{ marginBottom: 16 }}>
                          {(hotel.rooms || []).filter(r => roomQtys[r.type] > 0).map(r => (
                            <div key={r.type} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--hot-border)', fontSize: '0.85rem' }}>
                              <span style={{ color: 'var(--hot-text)', fontWeight: 500 }}>{r.type} × {roomQtys[r.type]}</span>
                              <span style={{ color: 'var(--hot-accent)', fontWeight: 700 }}>{(r.price * roomQtys[r.type]).toLocaleString()} ₸</span>
                            </div>
                          ))}
                          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', fontSize: '0.8rem', color: 'var(--hot-muted)' }}>
                            <span>× {nights} {nights === 1 ? 'ночь' : 'ночей'}</span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderTop: '2px solid var(--hot-border)', marginBottom: 14 }}>
                          <span style={{ fontWeight: 600, color: 'var(--hot-text)' }}>Итого</span>
                          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--hot-brown)', fontWeight: 700 }}>{grandTotal.toLocaleString()} ₸</span>
                        </div>
                      </>
                    ) : (
                      <p style={{ fontSize: '0.85rem', color: 'var(--hot-muted)', textAlign: 'center', padding: '16px 0' }}>
                        Выберите номер выше
                      </p>
                    )}

                    <div style={{ fontSize: '0.75rem', color: 'var(--hot-muted)', textAlign: 'right', marginBottom: 14 }}>
                      Баланс: {balance.toLocaleString()} ₸
                    </div>

                    <button
                      className="btn-hotel-book"
                      style={{ width: '100%', padding: '14px', fontSize: '1rem', borderRadius: 'var(--radius-md)' }}
                      onClick={handleBook}
                      disabled={totalRooms === 0}
                    >
                      {!user ? '🔑 Войдите для бронирования' : `Забронировать ${grandTotal > 0 ? grandTotal.toLocaleString() + ' ₸' : ''}`}
                    </button>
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

export default HotelDetailPage;
