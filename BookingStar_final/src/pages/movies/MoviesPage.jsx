import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from '../../components/common/Loader';
import Footer from '../../components/common/Footer';

const genres = ['Все', 'Фантастика', 'Драма', 'Триллер', 'Анимация', 'Вестерн'];

const MoviesPage = () => {
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('Все');
  const navigate = useNavigate();

  const [moviesData, setMoviesData] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/movies`)
      .then(res => res.json())
      .then(d => { setMoviesData(d.movies || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = filter === 'Все'
    ? moviesData
    : moviesData.filter(m => m.genre?.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="cinema-page">
      <main className="page-wrapper" style={{ background: 'var(--cin-bg)' }}>
        <header className="cinema-hero">
          <div className="container">
            <nav className="breadcrumb">
              <a href="/">Главная</a>
              <span style={{ opacity: 0.4 }}>›</span>
              <span>Кино</span>
            </nav>
            <span className="cinema-hero__eyebrow">СЕЙЧАС В ПРОКАТЕ</span>
            <h1 className="cinema-hero__title">Кино в Астане</h1>
            <p className="cinema-hero__sub">10 фильмов · выбери сеанс и место</p>
          </div>
        </header>

        <section className="section section--cinema">
          <div className="container">
            <div className="genre-pills">
              {genres.map(g => (
                <button
                  key={g}
                  className={`genre-pill${filter === g ? ' active' : ''}`}
                  onClick={() => setFilter(g)}
                >
                  {g}
                </button>
              ))}
            </div>

            {loading ? <Loader /> : (
              <div className="movies-grid">
                {filtered.map((movie, i) => (
                  <article
                    key={movie._id}
                    className="movie-card fade-in-up"
                    style={{ animationDelay: `${i * 0.06}s` }}
                    onClick={() => navigate(`/movies/${movie._id}`)}
                  >
                    <div className="movie-card__poster">
                      <img src={movie.poster} alt={movie.title} loading="lazy" />
                      <div className="movie-card__rating">⭐ {movie.rating}</div>
                    </div>
                    <div className="movie-card__body">
                      <h3 className="movie-card__title">{movie.title}</h3>
                      <p className="movie-card__genre">{movie.genre}</p>
                      <div className="movie-card__footer">
                        <span className="movie-card__price">от {movie.price.toLocaleString()} ₸</span>
                        <span className="movie-card__year">{movie.year}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <div style={{ background: 'var(--cin-bg)', borderTop: '1px solid var(--cin-border)' }}>
        <Footer />
      </div>
    </div>
  );
};

export default MoviesPage;
