import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from '../../components/common/Loader';
import Footer from '../../components/common/Footer';

const RestaurantsPage = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [restaurantsData, setRestaurantsData] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/restaurants`)
      .then(res => res.json())
      .then(d => { setRestaurantsData(d.restaurants || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="rest-page">
      <main className="page-wrapper" style={{ background: 'var(--rest-bg)' }}>
        <header className="rest-hero">
          <div className="container">
            <nav className="breadcrumb breadcrumb--rest">
              <a href="/">Главная</a>
              <span style={{ opacity: 0.4 }}>›</span>
              <span>Рестораны</span>
            </nav>
            <span className="rest-hero__label">РЕСТОРАНЫ АСТАНЫ</span>
            <h1 className="rest-hero__title">Изысканная кухня</h1>
            <p className="rest-hero__sub">3 ресторана · живое меню · бронирование онлайн</p>
          </div>
        </header>

        <section className="section section--rest">
          <div className="container">
            {loading ? <Loader /> : (
              <div className="rest-cards-grid">
                {restaurantsData.map((r, i) => (
                  <article
                    key={r._id}
                    className="rest-card fade-in-up"
                    style={{ animationDelay: `${i * 0.1}s` }}
                    onClick={() => navigate(`/restaurants/${r._id}`)}
                  >
                    <div className="rest-card__img">
                      <img src={r.image} alt={r.name} loading="lazy" />
                      <div className="rest-card__rating">★ {r.rating}</div>
                    </div>
                    <div className="rest-card__body">
                      <h2 className="rest-card__name">{r.name}</h2>
                      <p className="rest-card__cuisine">{r.cuisine}</p>
                      <p className="rest-card__desc">{r.description}</p>
                      <div className="rest-card__footer">
                        <div className="rest-card__check">
                          Средний чек: <strong>{(r.avgCheck || 0).toLocaleString()} ₸</strong>
                        </div>
                        <span className="rest-card__cta">Меню →</span>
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

export default RestaurantsPage;
