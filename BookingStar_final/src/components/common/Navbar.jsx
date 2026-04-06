import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useBalance } from '../../context/BalanceContext';
import UniversalSearch from './UniversalSearch';

const NAV_LINKS = [
  { to: '/movies',      label: 'Кино'      },
  { to: '/hotels',      label: 'Отели'     },
  { to: '/restaurants', label: 'Рестораны' },
  { to: '/events',      label: 'События'   },
];

const Navbar = () => {
  const { user, logout, setAuthModal } = useAuth();
  const { balance } = useBalance();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setMobileOpen(false); setSearchOpen(false); }, [location.pathname]);

  const path = location.pathname;
  let theme = '';
  if (path.startsWith('/movies') || path.includes('booking')) theme = 'navbar--cinema';
  else if (path.startsWith('/hotels'))      theme = 'navbar--hotel';
  else if (path.startsWith('/restaurants')) theme = 'navbar--restaurant';
  else if (path.startsWith('/events'))      theme = 'navbar--event';

  const fmt = (n) => new Intl.NumberFormat('ru-KZ').format(n);

  return (
    <>
      <header className={`navbar ${theme} ${scrolled ? 'navbar--scrolled' : ''}`}>

        {/* TOP STRIP */}
        <div className="navbar__strip">
          <div className="container navbar__strip-inner">
            <span className="navbar__strip-left">
              <span className="navbar__strip-dot" />
              Астана · Казахстан
            </span>
            <div className="navbar__strip-right">
              {user
                ? <span className="navbar__strip-user">Привет, {user.name}</span>
                : null}
              <Link to="/wallet" className="navbar__strip-link">Кошелёк</Link>
              <span className="navbar__strip-sep" />
              {user?.role === 'admin' && (
                <Link to="/admin" className="navbar__strip-link" style={{ color: '#fbbf24', fontWeight: 'bold' }}>Админ-панель</Link>
              )}
              {user
                ? <Link to="/profile" className="navbar__strip-link">Профиль</Link>
                : <button className="navbar__strip-link" onClick={() => setAuthModal('login')}>Войти</button>}
            </div>
          </div>
        </div>

        {/* MAIN ROW */}
        <div className="navbar__body">
          <div className="container navbar__body-inner">

            <Link to="/" className="navbar__logo">
              <span className="navbar__logo-star">★</span>
              Booking<em>Star</em>
            </Link>

            <nav className="navbar__nav" aria-label="Навигация">
              {NAV_LINKS.map(({ to, label }) => (
                <NavLink key={to} to={to}
                  className={({ isActive }) => `navbar__link${isActive ? ' active' : ''}`}>
                  {label}
                </NavLink>
              ))}
            </nav>

            <div className="navbar__actions">
              <button
                className={`navbar__search-toggle ${searchOpen ? 'open' : ''}`}
                onClick={() => setSearchOpen(s => !s)}
                aria-label="Поиск"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
                <span>Поиск</span>
              </button>

              {user && (
                <button className="navbar__balance" onClick={() => navigate('/wallet')}>
                  <span className="navbar__balance-sign">₸</span>
                  {fmt(balance)}
                </button>
              )}

              {user ? (
                <button className="navbar__avatar" onClick={() => navigate('/profile')} title={user.name}>
                  {user.avatar}
                </button>
              ) : (
                <button className="navbar__auth-btn" onClick={() => setAuthModal('login')}>
                  Войти
                </button>
              )}

              <button
                className={`navbar__burger ${mobileOpen ? 'open' : ''}`}
                onClick={() => setMobileOpen(s => !s)}
                aria-label="Меню"
              >
                <span /><span /><span />
              </button>
            </div>
          </div>

          {/* SEARCH PANEL */}
          <div className={`navbar__search-panel ${searchOpen ? 'navbar__search-panel--open' : ''}`}>
            <div className="container">
              <UniversalSearch autoFocus={searchOpen} />
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE OVERLAY */}
      <div
        className={`mobile-overlay ${mobileOpen ? 'mobile-overlay--open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* MOBILE DRAWER */}
      <aside className={`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}>
        <div className="mobile-drawer__top">
          <span className="mobile-drawer__brand">Booking<em>Star</em></span>
          <button className="mobile-drawer__close" onClick={() => setMobileOpen(false)}>✕</button>
        </div>

        <nav className="mobile-drawer__nav">
          {NAV_LINKS.map(({ to, label }) => (
            <Link key={to} to={to} className="mobile-drawer__link">
              <span>{label}</span>
              <span>→</span>
            </Link>
          ))}
        </nav>

        <hr className="mobile-drawer__hr" />

        <div className="mobile-drawer__util">
          {user ? (
            <>
              <Link to="/profile" className="mobile-drawer__util-link">Мой профиль</Link>
              {user?.role === 'admin' && <Link to="/admin" className="mobile-drawer__util-link" style={{ color: '#fbbf24', fontWeight: 'bold' }}>Админ-панель</Link>}
              <Link to="/wallet"  className="mobile-drawer__util-link">
                Кошелёк — <b>₸{fmt(balance)}</b>
              </Link>
              <button
                className="mobile-drawer__util-link mobile-drawer__util-link--danger"
                onClick={() => { logout(); setMobileOpen(false); }}
              >Выйти</button>
            </>
          ) : (
            <>
              <button className="mobile-drawer__util-link" onClick={() => { setAuthModal('login'); setMobileOpen(false); }}>Войти</button>
              <button className="mobile-drawer__util-link" onClick={() => { setAuthModal('register'); setMobileOpen(false); }}>Регистрация</button>
            </>
          )}
        </div>
      </aside>
    </>
  );
};

export default Navbar;
