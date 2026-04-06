import { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../components/common/Footer';
import { useEffect } from 'react';

const fmt = (n) => new Intl.NumberFormat('ru-KZ').format(n);
const fmtDate = (d) => new Date(d).toLocaleDateString('ru-KZ', { day: 'numeric', month: 'long', year: 'numeric' });

const EventsPage = () => {
  const [filter, setFilter] = useState('all');
  const [eventsData, setEventsData] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/events`)
      .then(res => res.json())
      .then(d => setEventsData(d.events || []))
      .catch(console.error);
  }, []);

  const filtered = filter === 'all' ? eventsData : eventsData.filter(e => e.category === filter);

  return (
    <>
      <main className="page-wrapper" style={{ background: 'var(--evt-bg, #0A0814)' }}>
        {/* HERO */}
        <section style={{
          background: 'linear-gradient(135deg, #0A0814 0%, #12082A 50%, #0D1A2A 100%)',
          padding: '80px 0 60px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'radial-gradient(ellipse at 20% 50%, rgba(59,130,246,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(236,72,153,0.15) 0%, transparent 60%)',
            pointerEvents: 'none'
          }} />
          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ marginBottom: 8 }}>
              <span style={{ fontFamily: 'var(--font-accent)', letterSpacing: '0.3em', fontSize: '0.85rem', color: '#818CF8' }}>
                СОБЫТИЯ
              </span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: 'clamp(2.2rem,5vw,3.8rem)', fontWeight: 900, marginBottom: 16 }}>
              Спорт & Концерты
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '1.05rem', maxWidth: 520 }}>
              Матчи КХЛ, живые концерты, open-air фестивали — всё в одном месте
            </p>
            {/* Filter Tabs */}
            <div style={{ display: 'flex', gap: 10, marginTop: 40, flexWrap: 'wrap' }}>
              {[['all','Все события'],['sports','⚽ Спорт'],['concert','🎵 Концерты']].map(([val, label]) => (
                <button key={val} onClick={() => setFilter(val)} style={{
                  padding: '10px 24px', borderRadius: 9999,
                  border: filter === val ? 'none' : '1.5px solid rgba(255,255,255,0.15)',
                  background: filter === val
                    ? (val === 'sports' ? 'linear-gradient(135deg,#3B82F6,#2563EB)' : val === 'concert' ? 'linear-gradient(135deg,#EC4899,#8B5CF6)' : 'linear-gradient(135deg,#818CF8,#6366F1)')
                    : 'rgba(255,255,255,0.05)',
                  color: filter === val ? '#fff' : 'rgba(255,255,255,0.6)',
                  fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer',
                  transition: 'all 0.2s'
                }}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* EVENTS GRID */}
        <section style={{ padding: '60px 0 80px', background: '#0A0814' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: 24 }}>
              {filtered.map((ev, i) => (
                <Link
                  to={`/events/${ev._id}`}
                  key={ev._id}
                  className="fade-in-up"
                  style={{
                    animationDelay: `${i * 0.08}s`,
                    background: '#12082A',
                    border: `1px solid rgba(255,255,255,0.08)`,
                    borderRadius: 20,
                    overflow: 'hidden',
                    display: 'block',
                    transition: 'transform 0.25s, box-shadow 0.25s',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = ev.category === 'sports' ? '0 20px 60px rgba(59,130,246,0.25)' : '0 20px 60px rgba(236,72,153,0.25)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
                >
                  <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                    <img src={ev.image} alt={ev.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(10,8,20,0.8) 0%, transparent 60%)' }} />
                    <span style={{
                      position: 'absolute', top: 14, left: 14,
                      padding: '5px 12px', borderRadius: 9999,
                      background: ev.category === 'sports' ? 'rgba(59,130,246,0.9)' : 'rgba(236,72,153,0.9)',
                      color: '#fff', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em'
                    }}>
                      {ev.category === 'sports' ? '⚡ СПОРТ' : '🎵 КОНЦЕРТ'}
                    </span>
                    {ev.seatsLeft < 2000 && (
                      <span style={{
                        position: 'absolute', top: 14, right: 14,
                        padding: '5px 12px', borderRadius: 9999,
                        background: 'rgba(239,68,68,0.9)',
                        color: '#fff', fontSize: '0.7rem', fontWeight: 700
                      }}>
                        МАЛО МЕСТ
                      </span>
                    )}
                  </div>
                  <div style={{ padding: '20px 22px 22px' }}>
                    <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', marginBottom: 6, fontWeight: 600, letterSpacing: '0.05em' }}>
                      {ev.subtitle}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '1.25rem', fontWeight: 700, marginBottom: 14, lineHeight: 1.25 }}>
                      {ev.title}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 18 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)' }}>
                        <span>📅</span>
                        <span>{fmtDate(ev.date)} · {ev.time}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)' }}>
                        <span>📍</span>
                        <span>{ev.venue}, {ev.city}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', display: 'block' }}>от</span>
                        <span style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.3rem', fontWeight: 700,
                          color: ev.category === 'sports' ? '#60A5FA' : '#F472B6'
                        }}>
                          {fmt(ev.price)} ₸
                        </span>
                      </div>
                      <span style={{
                        padding: '8px 18px', borderRadius: 9999,
                        background: ev.category === 'sports' ? 'rgba(59,130,246,0.15)' : 'rgba(236,72,153,0.15)',
                        border: `1.5px solid ${ev.category === 'sports' ? 'rgba(59,130,246,0.4)' : 'rgba(236,72,153,0.4)'}`,
                        color: ev.category === 'sports' ? '#93C5FD' : '#F9A8D4',
                        fontSize: '0.82rem', fontWeight: 600
                      }}>
                        Купить →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default EventsPage;
