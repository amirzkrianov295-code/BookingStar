import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Loader from '../../components/common/Loader';
import Footer from '../../components/common/Footer';

const MovieDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setSessionInfo } = useCart();
  const [loading, setLoading] = useState(true);
  const [selectedCinema, setSelectedCinema] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);

  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/movies/${id}`)
      .then(res => res.json())
      .then(d => { setMovie(d.movie); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  if (!movie) return (
    <div className="cinema-page" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: 'var(--cin-muted)' }}>Фильм не найден.</p>
    </div>
  );

  const handleBook = () => {
    if (!selectedCinema || !selectedSession) return;
    const sessionTimeStr = selectedSession.time || selectedSession;
    const sessionId = `${movie._id}-${selectedCinema.name}-${sessionTimeStr}`;
    setSessionInfo({ movie, cinema: selectedCinema, session: sessionTimeStr, sessionId });
    navigate(`/movies/booking/${sessionId}`);
  };

  const sessionLabel = (s) => {
    const h = parseInt(s);
    if (h < 13) return '🌅 Утро';
    if (h < 18) return '☀️ День';
    return '🌙 Вечер';
  };

  return (
    <div className="cinema-page">
      <main className="page-wrapper" style={{ background: 'var(--cin-bg)' }}>
        {loading ? <div style={{ paddingTop: 80 }}><Loader /></div> : (
          <>
            {/* HERO BACKDROP */}
            <div className="movie-detail-hero">
              <div className="movie-detail-hero__backdrop">
                <img src={movie.backdrop} alt={movie.title} />
              </div>
              <div className="movie-detail-hero__gradient" />
              <div className="movie-detail-hero__content">
                <div className="container">
                  <nav className="breadcrumb" style={{ marginBottom: 24 }}>
                    <a href="/movies" style={{ color: 'rgba(255,255,255,0.6)' }}>Кино</a>
                    <span style={{ color: 'rgba(255,255,255,0.3)' }}>›</span>
                    <span style={{ color: 'rgba(255,255,255,0.9)' }}>{movie?.title || 'Загрузка'}</span>
                  </nav>
                  <div style={{ display: 'flex', gap: 28, alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div className="movie-detail-poster">
                      <img src={movie.poster} alt={movie.title} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
                        {[movie.genre, movie.duration, String(movie.year)].map(tag => (
                          <span key={tag} style={{
                            padding: '4px 14px', borderRadius: 999,
                            background: 'rgba(124,58,237,0.3)', border: '1px solid rgba(124,58,237,0.5)',
                            color: 'var(--cin-accent2)', fontSize: '0.75rem', fontWeight: 600,
                            backdropFilter: 'blur(8px)',
                          }}>{tag}</span>
                        ))}
                      </div>
                      <h1 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, marginBottom: 14 }}>
                        {movie.title}
                      </h1>
                      <div style={{ display: 'flex', gap: 20, color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
                        <span style={{ color: 'var(--cin-gold)', fontWeight: 700 }}>⭐ {movie.rating}</span>
                        <span>{movie.duration}</span>
                        <span>{movie.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <section className="sessions-section">
              <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 40, alignItems: 'start' }}>
                  <div>
                    <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--cin-text)', fontSize: '1.4rem', marginBottom: 12 }}>О фильме</h2>
                    <p style={{ color: 'var(--cin-muted)', lineHeight: 1.8, marginBottom: 48 }}>{movie.description}</p>

                    <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--cin-text)', fontSize: '1.4rem', marginBottom: 24 }}>
                      Выберите <span style={{ color: 'var(--cin-accent2)', fontStyle: 'italic' }}>сеанс</span>
                    </h2>

                    <div className="cinema-sessions-container">
                      {(movie.cinemas || []).map(cinema => (
                        <div key={cinema._id || cinema.name} className="cinema-session-group">
                          <div className="cinema-session-group__header">
                            <span style={{ fontSize: '1.2rem' }}>🎭</span>
                            <div>
                              <div className="cinema-session-group__name">{cinema.name}</div>
                              <div style={{ fontSize: '0.75rem', color: 'var(--cin-muted)', marginTop: 2 }}>📍 {cinema.address}</div>
                            </div>
                          </div>
                          <div className="cinema-session-group__body">
                            <div className="session-times">
                              {(cinema.sessions || []).map((s, idx) => {
                                const sessionTime = s.time || s;
                                const active = selectedCinema?.name === cinema.name && selectedSession === sessionTime;
                                return (
                                  <button
                                    key={idx}
                                    className="session-time-btn"
                                    style={active ? {
                                      background: 'var(--cin-accent)', borderColor: 'var(--cin-accent)',
                                      color: '#fff', transform: 'translateY(-2px)',
                                      boxShadow: '0 4px 16px var(--cin-glow)',
                                    } : {}}
                                    onClick={() => { setSelectedCinema(cinema); setSelectedSession(s); }}
                                  >
                                    <span style={{ fontSize: '0.7rem', display: 'block', opacity: 0.7, marginBottom: 2 }}>{sessionLabel(s.time)}</span>
                                    {sessionTime}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sticky sidebar */}
                  <div className="cinema-sidebar">
                    <img src={movie.poster} alt={movie.title} style={{ width: '100%', aspectRatio: '2/3', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: 20 }} />
                    <div className="cinema-sidebar__movie">{movie.title}</div>
                    <div className="cinema-sidebar__info" style={{ marginBottom: 20 }}>
                      {movie.genre} · {movie.duration}
                    </div>

                    {selectedCinema && selectedSession ? (
                      <>
                        <div style={{
                          background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)',
                          borderRadius: 'var(--radius-md)', padding: '14px 16px', marginBottom: 20,
                        }}>
                          <p style={{ fontSize: '0.75rem', color: 'var(--cin-muted)', marginBottom: 4 }}>Кинотеатр</p>
                          <p style={{ fontWeight: 700, color: 'var(--cin-text)', fontSize: '0.9rem' }}>{selectedCinema.name}</p>
                          <p className="cinema-sidebar__time" style={{ marginTop: 6 }}>🕐 {selectedSession.time || selectedSession}</p>
                        </div>
                        <div style={{ marginBottom: 12, fontSize: '0.8rem', color: 'var(--cin-muted)' }}>
                          Цена за место: <strong style={{ color: 'var(--cin-accent2)' }}>{movie.price || 2000} ₸</strong>
                        </div>
                        <button className="btn-cinema-pay" onClick={handleBook}>
                          Выбрать места →
                        </button>
                      </>
                    ) : (
                      <p style={{ color: 'var(--cin-muted)', fontSize: '0.875rem', textAlign: 'center', padding: '20px 0' }}>
                        Выберите кинотеатр<br />и время сеанса
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
      <div style={{ background: 'var(--cin-bg)', borderTop: '1px solid var(--cin-border)' }}>
        <Footer />
      </div>
    </div>
  );
};

export default MovieDetailPage;
