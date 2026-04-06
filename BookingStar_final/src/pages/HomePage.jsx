import { Link } from 'react-router-dom';
import Footer from '../components/common/Footer';

const sectors = [
  {
    key: 'cinema',
    cls: 'sector-tile--cinema',
    icon: '🎬',
    label: 'КИНО',
    sub: '10 фильмов в прокате',
    link: '/movies',
  },
  {
    key: 'hotel',
    cls: 'sector-tile--hotel',
    icon: '🏨',
    label: 'ОТЕЛИ',
    sub: '5 отелей · от стандарта до люкса',
    link: '/hotels',
  },
  {
    key: 'restaurant',
    cls: 'sector-tile--restaurant',
    icon: '🍽',
    label: 'РЕСТОРАНЫ',
    sub: '3 ресторана · живое меню',
    link: '/restaurants',
  },
  {
    key: 'events',
    cls: 'sector-tile--events',
    icon: '🎪',
    label: 'СОБЫТИЯ',
    sub: 'Спорт · Концерты · Фестивали',
    link: '/events',
  },
];

const features = [
  { icon: '⚡', title: 'Мгновенное бронирование', desc: 'Выбери место, номер или столик — подтвердить за секунды, без очередей.' },
  { icon: '💳', title: 'Единый кошелёк', desc: 'Пополни баланс один раз и оплачивай всё: билеты, ночи в отеле, ужин.' },
  { icon: '📋', title: 'История броней', desc: 'Все бронирования в личном кабинете. Никаких потерянных подтверждений.' },
  { icon: '🔍', title: 'Универсальный поиск', desc: 'Ищи фильмы, отели, рестораны и события одновременно в одной строке.' },
];

const HomePage = () => (
  <>
    <main className="page-wrapper" style={{ background: 'var(--bg)' }}>
      {/* HERO */}
      <section className="home-hero">
        <span className="home-hero__eyebrow">АСТАНА · КАЗАХСТАН · 2025</span>
        <h1 className="home-hero__title">
          Бронируй всё<br />
          <span className="line2">в одном месте</span>
        </h1>
        <p className="home-hero__subtitle">
          Кино, отели, рестораны и события — выбирай, бронируй и оплачивай без лишних шагов.
        </p>

        {/* FOUR SECTOR TILES */}
        <div className="sector-tiles">
          {sectors.map((s, i) => (
            <Link
              key={s.key}
              to={s.link}
              className={`sector-tile ${s.cls}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="sector-tile__bg" />
              <div className="sector-tile__overlay" />
              <div className="sector-tile__content">
                <span className="sector-tile__icon">{s.icon}</span>
                <span className="sector-tile__label">{s.label}</span>
                <span className="sector-tile__sub">{s.sub}</span>
              </div>
              <span className="sector-tile__arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-strip">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <span style={{ fontFamily: 'var(--font-accent)', letterSpacing: '0.25em', fontSize: '0.85rem', color: 'var(--cin-accent)', display: 'block', marginBottom: 12 }}>
              ПОЧЕМУ BOOKINGSTAR
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700 }}>
              Просто. Быстро. <em style={{ color: 'var(--cin-accent)', fontStyle: 'italic' }}>Удобно</em>
            </h2>
          </div>
          <div className="features-strip__grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))' }}>
            {features.map((f, i) => (
              <div key={i} className="feature-card fade-in-up" style={{ animationDelay: `${i * 0.12}s` }}>
                <span className="feature-card__icon">{f.icon}</span>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default HomePage;
