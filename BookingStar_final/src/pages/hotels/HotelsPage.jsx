import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from '../../components/common/Loader';
import Footer from '../../components/common/Footer';

const renderStars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);

const HotelsPage = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [hotelsData, setHotelsData] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/hotels`)
      .then(res => res.json())
      .then(d => { setHotelsData(d.hotels || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="hotel-page">
      <main className="page-wrapper" style={{ background: 'var(--hot-bg)' }}>
        <header className="hotel-hero">
          <div className="container">
            <nav className="breadcrumb breadcrumb--hotel">
              <a href="/">Главная</a>
              <span style={{ opacity: 0.4 }}>›</span>
              <span>Отели</span>
            </nav>
            <span className="hotel-hero__label">ОТЕЛИ АСТАНЫ</span>
            <h1 className="hotel-hero__title">Найдите идеальный отель</h1>
            <p className="hotel-hero__sub">5 отелей · от уютного стандарта до президентского люкса</p>
          </div>
        </header>

        <section className="section section--hotel">
          <div className="container">
            {loading ? <Loader /> : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {hotelsData.map((hotel, i) => (
                  <article
                    key={hotel._id}
                    className="hotel-card fade-in-up"
                    style={{ animationDelay: `${i * 0.08}s` }}
                    onClick={() => navigate(`/hotels/${hotel._id}`)}
                  >
                    <div className="hotel-card__img">
                      <img src={hotel.images[0]} alt={hotel.name} loading="lazy" />
                      <div className="hotel-card__stars">{renderStars(hotel.stars)}</div>
                    </div>
                    <div className="hotel-card__body">
                      <div>
                        <div className="hotel-card__header">
                          <h2 className="hotel-card__name">{hotel.name}</h2>
                          <span className="hotel-card__rating">{hotel.rating} ★</span>
                        </div>
                        <p className="hotel-card__location">📍 {hotel.location}</p>
                        <p className="hotel-card__desc">{hotel.description}</p>
                        <div className="hotel-card__amenities">
                          {(hotel.amenities || []).slice(0, 6).map(a => (
                            <span key={a} className="amenity-tag">{a}</span>
                          ))}
                          {(hotel.amenities || []).length > 6 && (
                            <span className="amenity-tag" style={{ color: 'var(--hot-accent)' }}>+{(hotel.amenities || []).length - 6}</span>
                          )}
                        </div>
                      </div>
                      <div className="hotel-card__footer">
                        <div>
                          <span className="hotel-card__price-label">от </span>
                          <span className="hotel-card__price">{((hotel.rooms || [])[0]?.price || 0).toLocaleString()} ₸</span>
                          <span className="hotel-card__price-unit"> / ночь</span>
                        </div>
                        <span className="hotel-card__cta">Подробнее →</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HotelsPage;
