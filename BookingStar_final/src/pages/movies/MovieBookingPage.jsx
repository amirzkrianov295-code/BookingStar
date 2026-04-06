import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useBalance } from '../../context/BalanceContext';
import { useBookings } from '../../context/BookingsContext';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import Footer from '../../components/common/Footer';

const ROWS = 9;
const COLS = 15;

// ALL seats start free — users occupy them during the session
const generateSeats = () =>
  Array.from({ length: ROWS }, (_, row) =>
    Array.from({ length: COLS }, (_, col) => ({
      id: `${row}-${col}`,
      row: row + 1,
      col: col + 1,
      taken: false,
    }))
  );

const ROW_LETTERS = 'АБВГДЕЖЗИ';

const Receipt = ({ movie, cinema, session, seats, total, onClose }) => (
  <div className="receipt-overlay">
    <div className="receipt-box">
      <span className="receipt-checkmark">✅</span>
      <h2 className="receipt-title">Билеты куплены!</h2>
      <p className="receipt-sub">Приятного просмотра!</p>
      <div className="receipt-details">
        <div className="receipt-row">
          <span style={{ color: 'var(--muted)' }}>Фильм</span>
          <span style={{ fontWeight: 600 }}>{movie}</span>
        </div>
        <div className="receipt-row">
          <span style={{ color: 'var(--muted)' }}>Кинотеатр</span>
          <span>{cinema}</span>
        </div>
        <div className="receipt-row">
          <span style={{ color: 'var(--muted)' }}>Сеанс</span>
          <span>{session}</span>
        </div>
        <div className="receipt-row">
          <span style={{ color: 'var(--muted)' }}>Места</span>
          <span>{seats}</span>
        </div>
        <div className="receipt-row">
          <span>Итого</span>
          <span style={{ color: 'var(--cin-accent)' }}>{total.toLocaleString()} ₸</span>
        </div>
      </div>
      <button className="receipt-btn" onClick={onClose}>Закрыть</button>
    </div>
  </div>
);

const MovieBookingPage = () => {
  const { session_id } = useParams();
  const navigate = useNavigate();
  const { movieCart, addMovieSeat, removeMovieSeat, clearMovieCart } = useCart();
  const { balance, deduct } = useBalance();
  const { addBooking } = useBookings();
  const { showToast } = useToast();
  const { user, setAuthModal } = useAuth();
  const [receipt, setReceipt] = useState(null);

  const seats = useMemo(() => generateSeats(), []);
  const { sessionInfo } = movieCart;
  const selectedSet = new Set(movieCart.seats.map(s => s.id));

  const handleSeatClick = (seat) => {
    if (seat.taken) return;
    if (selectedSet.has(seat.id)) removeMovieSeat(seat.id);
    else addMovieSeat(seat);
  };

  const pricePerSeat = sessionInfo?.movie?.price || 3500;
  const totalPrice = movieCart.seats.length * pricePerSeat;

  const handlePay = () => {
    if (!user) { setAuthModal('login'); return; }
    if (movieCart.seats.length === 0) { showToast('Выберите хотя бы одно место', 'error'); return; }
    const ok = deduct(totalPrice, `Кино: ${sessionInfo?.movie?.title}`);
    if (!ok) { showToast('Недостаточно средств на балансе', 'error'); return; }
    const seatsLabel = movieCart.seats.map(s => `${ROW_LETTERS[s.row - 1]}${s.col}`).join(', ');
    addBooking({
      type: 'cinema',
      name: sessionInfo?.movie?.title || 'Кино',
      detail: `${sessionInfo?.cinema?.name} · ${sessionInfo?.session} · ${movieCart.seats.length} мест`,
      amount: totalPrice,
    });
    setReceipt({
      movie: sessionInfo?.movie?.title,
      cinema: sessionInfo?.cinema?.name,
      session: sessionInfo?.session,
      seats: seatsLabel,
      total: totalPrice,
    });
    clearMovieCart();
  };

  return (
    <div className="cinema-page">
      {receipt && (
        <Receipt
          {...receipt}
          onClose={() => { setReceipt(null); navigate('/profile'); }}
        />
      )}
      <main className="page-wrapper" style={{ background: 'var(--cin-bg)' }}>
        <header className="cinema-hero">
          <div className="container">
            <nav className="breadcrumb">
              <a href="/movies">Кино</a>
              <span style={{ opacity: 0.4 }}>›</span>
              <span>{sessionInfo?.movie?.title || 'Выбор мест'}</span>
            </nav>
            <span className="cinema-hero__eyebrow">ЗАЛ · ВЫБОР МЕСТ</span>
            <h1 className="cinema-hero__title">Выбор мест</h1>
            {sessionInfo && (
              <p className="cinema-hero__sub">{sessionInfo.cinema.name} · {sessionInfo.session}</p>
            )}
          </div>
        </header>

        <section className="section section--cinema">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 32, alignItems: 'start' }}>
              {/* SEAT MAP */}
              <div className="seat-map-wrapper">
                <div className="seat-map__screen" />
                <div className="seat-map__rows">
                  {seats.map((row, rowIdx) => (
                    <div key={rowIdx} className="seat-map__row">
                      <span className="seat-map__row-label">{ROW_LETTERS[rowIdx]}</span>
                      {row.map(seat => {
                        const isChosen = selectedSet.has(seat.id);
                        const cls = seat.taken ? 'seat--taken' : isChosen ? 'seat--chosen' : 'seat--free';
                        return (
                          <button
                            key={seat.id}
                            className={`seat ${cls}`}
                            onClick={() => handleSeatClick(seat)}
                            title={`Ряд ${ROW_LETTERS[rowIdx]}, место ${seat.col}`}
                          />
                        );
                      })}
                      <span className="seat-map__row-label">{ROW_LETTERS[rowIdx]}</span>
                    </div>
                  ))}
                </div>
                <div className="seat-legend">
                  <div className="seat-legend__item">
                    <div className="seat-legend__dot" style={{ background: 'var(--cin-seat-free)', opacity: 0.7 }} />
                    Свободно
                  </div>
                  <div className="seat-legend__item">
                    <div className="seat-legend__dot" style={{ background: 'var(--cin-seat-chosen)' }} />
                    Выбрано
                  </div>
                  <div className="seat-legend__item">
                    <div className="seat-legend__dot" style={{ background: 'var(--cin-seat-taken)' }} />
                    Занято
                  </div>
                </div>
              </div>

              {/* SIDEBAR */}
              <div className="cinema-sidebar">
                <h3 className="cinema-sidebar__title">Ваш заказ</h3>
                {sessionInfo && (
                  <div style={{ marginBottom: 16 }}>
                    <div className="cinema-sidebar__movie">{sessionInfo.movie.title}</div>
                    <div className="cinema-sidebar__info">{sessionInfo.cinema.name}</div>
                    <div className="cinema-sidebar__time" style={{ marginTop: 4 }}>🕐 {sessionInfo.session}</div>
                  </div>
                )}
                <div className="divider" />

                <div className="cinema-sidebar__seats">
                  {movieCart.seats.length > 0 ? movieCart.seats.map(s => (
                    <div key={s.id} className="cinema-sidebar__seat-item">
                      <span className="cinema-sidebar__seat-name">
                        Ряд {ROW_LETTERS[s.row - 1]}, место {s.col}
                      </span>
                      <span className="cinema-sidebar__seat-price">{pricePerSeat.toLocaleString()} ₸</span>
                      <button className="cinema-sidebar__seat-remove" onClick={() => removeMovieSeat(s.id)}>×</button>
                    </div>
                  )) : (
                    <p style={{ fontSize: '0.82rem', color: 'var(--cin-muted)', textAlign: 'center', padding: '16px 0' }}>
                      Нажмите на свободное место
                    </p>
                  )}
                </div>

                <div className="cinema-sidebar__total">
                  <span className="cinema-sidebar__total-label">Итого</span>
                  <span className="cinema-sidebar__total-amount">{totalPrice.toLocaleString()} ₸</span>
                </div>
                <div className="cinema-sidebar__balance">
                  Баланс: {balance.toLocaleString()} ₸
                </div>

                <button
                  className="btn-cinema-pay"
                  onClick={handlePay}
                  disabled={movieCart.seats.length === 0}
                >
                  {!user ? '🔑 Войдите для оплаты' : `Оплатить ${totalPrice > 0 ? totalPrice.toLocaleString() + ' ₸' : ''}`}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div style={{ background: 'var(--cin-bg)', borderTop: '1px solid var(--cin-border)' }}>
        <Footer />
      </div>
    </div>
  );
};

export default MovieBookingPage;
