import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingsContext';
import { useBalance } from '../context/BalanceContext';
import Footer from '../components/common/Footer';

const TYPE_META = {
  cinema:     { icon: '🎬', label: 'Кино',      bg: 'rgba(124,58,237,0.08)',  color: 'var(--cin-accent)' },
  hotel:      { icon: '🏨', label: 'Отель',     bg: 'rgba(181,137,42,0.08)', color: 'var(--hot-accent)' },
  restaurant: { icon: '🍽', label: 'Ресторан',  bg: 'rgba(194,68,14,0.08)',  color: 'var(--rest-accent)' },
  event:      { icon: '🎪', label: 'Событие',   bg: 'rgba(59,130,246,0.08)', color: '#3B82F6' },
};

const formatDate = (iso) => new Date(iso).toLocaleDateString('ru-RU', {
  day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
});

const fmt = (n) => new Intl.NumberFormat('ru-KZ').format(n);

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const { bookings } = useBookings();
  const { balance } = useBalance();
  const navigate = useNavigate();

  if (!user) return (
    <main className="page-wrapper">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: 16 }}>
        <span style={{ fontSize: '3rem' }}>🔑</span>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>Войдите в аккаунт</h2>
        <p style={{ color: 'var(--muted)' }}>Чтобы просматривать профиль и историю броней</p>
        <button onClick={() => navigate('/')} style={{ padding: '12px 28px', background: 'var(--cin-accent)', color: '#fff', borderRadius: 999, fontWeight: 700, marginTop: 8 }}>
          На главную
        </button>
      </div>
    </main>
  );

  // Normalise fields — old entries use `name/detail/amount`, event entries use `title/info/total`
  const normalise = (b) => ({
    ...b,
    name:   b.name   || b.title  || '—',
    detail: b.detail || b.info   || '',
    amount: b.amount ?? b.total  ?? 0,
  });

  const totalSpent = bookings.reduce((s, b) => s + (b.amount ?? b.total ?? 0), 0);

  return (
    <>
      <main className="page-wrapper">
        {/* Profile hero */}
        <div className="profile-hero">
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
              <div className="profile-avatar-circle">{user.avatar}</div>
              <div style={{ flex: 1 }}>
                <h1 className="profile-name">{user.name}</h1>
                <p className="profile-email">{user.email}</p>
                <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
                  <button onClick={() => navigate('/wallet')} style={{ padding: '8px 20px', borderRadius: 999, border: '1.5px solid var(--border)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)', transition: 'all 0.2s' }}>
                    💳 Кошелёк
                  </button>
                  <button onClick={logout} style={{ padding: '8px 20px', borderRadius: 999, border: '1.5px solid #FCA5A5', fontSize: '0.85rem', fontWeight: 600, color: '#DC2626', transition: 'all 0.2s' }}>
                    Выйти
                  </button>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginBottom: 4, letterSpacing: '0.05em' }}>БАЛАНС</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--cin-accent)' }}>{fmt(balance)} ₸</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 4 }}>{bookings.length} броней · {fmt(totalSpent)} ₸ потрачено</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        {bookings.length > 0 && (
          <section style={{ background: 'var(--surface)', borderBottom: '1px solid var(--border)', padding: '24px 0' }}>
            <div className="container">
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                {Object.entries(TYPE_META).map(([type, meta]) => {
                  const count = bookings.filter(b => b.type === type).length;
                  if (count === 0) return null;
                  return (
                    <div key={type} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 18px', borderRadius: 12, background: meta.bg, border: `1px solid ${meta.color}20` }}>
                      <span style={{ fontSize: '1.2rem' }}>{meta.icon}</span>
                      <div>
                        <div style={{ fontWeight: 700, color: meta.color, fontSize: '1.2rem', lineHeight: 1 }}>{count}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>{meta.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Bookings list */}
        <section className="section">
          <div className="container">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, marginBottom: 28 }}>
              История <em style={{ fontStyle: 'italic', color: 'var(--cin-accent)' }}>броней</em>
            </h2>

            {bookings.length === 0 ? (
              <div className="empty-state">
                <span className="empty-state__icon">🎟</span>
                <h3 className="empty-state__title">Пока нет броней</h3>
                <p className="empty-state__desc">Забронируй кино, отель, ресторан или купи билет на событие</p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24, flexWrap: 'wrap' }}>
                  <button onClick={() => navigate('/movies')} style={{ padding: '12px 24px', background: 'var(--cin-accent)', color: '#fff', borderRadius: 999, fontWeight: 700 }}>🎬 Кино</button>
                  <button onClick={() => navigate('/hotels')} style={{ padding: '12px 24px', background: 'var(--hot-accent)', color: '#fff', borderRadius: 999, fontWeight: 700 }}>🏨 Отели</button>
                  <button onClick={() => navigate('/restaurants')} style={{ padding: '12px 24px', background: 'var(--rest-accent)', color: '#fff', borderRadius: 999, fontWeight: 700 }}>🍽 Рестораны</button>
                  <button onClick={() => navigate('/events')} style={{ padding: '12px 24px', background: '#3B82F6', color: '#fff', borderRadius: 999, fontWeight: 700 }}>🎪 События</button>
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {bookings.map((raw, i) => {
                  const b = normalise(raw);
                  const meta = TYPE_META[b.type] || { icon: '📋', label: 'Бронь', bg: 'rgba(0,0,0,0.04)', color: 'var(--muted)' };
                  return (
                    <div key={b.id || i} className="booking-item fade-in-up" style={{ animationDelay: `${i * 0.05}s` }}>
                      <div className="booking-item__icon" style={{ background: meta.bg }}>
                        {b.icon || meta.icon}
                      </div>
                      <div className="booking-item__body">
                        <div className="booking-item__name">{b.name}</div>
                        <div className="booking-item__detail">{b.detail}</div>
                        <div className="booking-item__date">{formatDate(b.date || b.createdAt)}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div className="booking-item__amount" style={{ color: meta.color }}>{fmt(b.amount)} ₸</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--light)', marginTop: 4 }}>{meta.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProfilePage;
