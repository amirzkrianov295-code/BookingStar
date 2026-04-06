import { Link } from 'react-router-dom';

const SERVICES = [
  { to: '/movies',      label: 'Кино',                desc: '10 фильмов в прокате' },
  { to: '/hotels',      label: 'Отели',               desc: 'Астана и Алматы' },
  { to: '/restaurants', label: 'Рестораны',           desc: 'Меню и бронь столика' },
  { to: '/events',      label: 'События',             desc: 'Спорт и концерты' },
];

const SUPPORT = [
  { to: '/profile',     label: 'Личный кабинет' },
  { to: '/wallet',      label: 'Кошелёк' },
];

const CONTACTS = [
  { href: 'tel:+77172000000', label: '+7 717 200-00-00' },
  { href: 'mailto:hello@bookingstar.kz', label: 'hello@bookingstar.kz' },
];

const SOCIAL = [
  { href: '#', label: 'Instagram',  handle: '@bookingstar.kz' },
  { href: '#', label: 'Telegram',   handle: 't.me/bookingstar' },
  { href: '#', label: 'WhatsApp',   handle: '+7 717 200-00-00' },
];

const Footer = () => (
  <footer className="footer">

    {/* ── NEWSLETTER BANNER ── */}
    <div className="footer__banner">
      <div className="container footer__banner-inner">
        <div className="footer__banner-text">
          <h3 className="footer__banner-title">Узнавайте о скидках первыми</h3>
          <p className="footer__banner-sub">Специальные предложения на кино, отели и события — только для подписчиков</p>
        </div>
        <form className="footer__banner-form" onSubmit={e => e.preventDefault()}>
          <input
            type="email"
            placeholder="ваш@email.com"
            className="footer__banner-input"
            aria-label="Email для подписки"
          />
          <button type="submit" className="footer__banner-btn">Подписаться</button>
        </form>
      </div>
    </div>

    {/* ── MAIN GRID ── */}
    <div className="footer__main">
      <div className="container footer__grid">

        {/* Brand column */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <span className="footer__logo-star">★</span>
            Booking<em>Star</em>
          </Link>
          <p className="footer__tagline">
            Универсальная система бронирования для жителей Казахстана. Кино, отели, рестораны и события в одном приложении.
          </p>
          <div className="footer__socials">
            {SOCIAL.map(s => (
              <a key={s.label} href={s.href} className="footer__social" aria-label={s.label}>
                <span className="footer__social-name">{s.label}</span>
                <span className="footer__social-handle">{s.handle}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="footer__col">
          <p className="footer__col-title">Сервисы</p>
          <ul className="footer__col-list">
            {SERVICES.map(s => (
              <li key={s.to}>
                <Link to={s.to} className="footer__col-link">
                  <span>{s.label}</span>
                  <span className="footer__col-desc">{s.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div className="footer__col">
          <p className="footer__col-title">Аккаунт</p>
          <ul className="footer__col-list">
            {SUPPORT.map(s => (
              <li key={s.to}>
                <Link to={s.to} className="footer__col-link">
                  <span>{s.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="footer__col-title" style={{ marginTop: 28 }}>Контакты</p>
          <ul className="footer__col-list">
            {CONTACTS.map(c => (
              <li key={c.href}>
                <a href={c.href} className="footer__col-link">
                  <span>{c.label}</span>
                </a>
              </li>
            ))}
            <li className="footer__col-addr">Казахстан, г. Астана<br/>пр. Туран, 24, БЦ «Нур Тауэр»</li>
          </ul>
        </div>

        {/* Legal & info */}
        <div className="footer__col">
          <p className="footer__col-title">О проекте</p>
          <p className="footer__about">
            BookingStar — учебный проект курсовой работы по специальности «Программное обеспечение» (ПО-2401).
          </p>
          <p className="footer__about" style={{ marginTop: 12 }}>
            Автор: <strong>Амир Зкриянов</strong>
          </p>
          <div className="footer__badges">
            <span className="footer__badge">React 18</span>
            <span className="footer__badge">Vite</span>
            <span className="footer__badge">React Router v6</span>
          </div>
        </div>
      </div>
    </div>

    {/* ── BOTTOM BAR ── */}
    <div className="footer__bottom">
      <div className="container footer__bottom-inner">
        <p className="footer__copy">
          © 2025 BookingStar. Все права защищены. Амир Зкриянов.
        </p>
        <div className="footer__bottom-links">
          <a href="#" className="footer__bottom-link">Политика конфиденциальности</a>
          <span className="footer__bottom-sep">·</span>
          <a href="#" className="footer__bottom-link">Условия использования</a>
          <span className="footer__bottom-sep">·</span>
          <a href="#" className="footer__bottom-link">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
