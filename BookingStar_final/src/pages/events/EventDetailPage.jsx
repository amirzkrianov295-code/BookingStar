import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useEffect } from 'react';
import { useBalance } from '../../context/BalanceContext';
import { useBookings } from '../../context/BookingsContext';
import { useToast } from '../../context/ToastContext';
import Footer from '../../components/common/Footer';

const fmt = (n) => new Intl.NumberFormat('ru-KZ').format(n);
const fmtDate = (d) => new Date(d).toLocaleDateString('ru-KZ', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' });

const EventDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/events/${id}`)
      .then(res => res.json())
      .then(d => setEvent(d.event))
      .catch(console.error);
  }, [id]);
  const { user, setAuthModal } = useAuth();
  const { balance, deduct } = useBalance();
  const { addBooking } = useBookings();
  const { showToast } = useToast();

  const [selectedSection, setSelectedSection] = useState(null);
  const [qty, setQty] = useState(1);
  const [showPayModal, setShowPayModal] = useState(false);
  const [receipt, setReceipt] = useState(null);

  if (!event) return (
    <div className="page-wrapper" style={{ background: '#0A0814', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', color: '#fff' }}>
        <p style={{ fontSize: '2rem', marginBottom: 12 }}>🎪</p>
        <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: 16 }}>Событие не найдено</h2>
        <Link to="/events" style={{ color: '#818CF8' }}>← Назад к событиям</Link>
      </div>
    </div>
  );

  const isConcert = event.category === 'concert';
  const accent = isConcert ? '#EC4899' : '#3B82F6';
  const accent2 = isConcert ? '#F9A8D4' : '#93C5FD';
  const glow = isConcert ? 'rgba(236,72,153,0.3)' : 'rgba(59,130,246,0.3)';
  const total = selectedSection ? selectedSection.price * qty : 0;

  const handleBuy = () => {
    if (!user) { setAuthModal('login'); return; }
    if (!selectedSection) { showToast('Выберите секцию', 'error'); return; }
    setShowPayModal(true);
  };

  const handlePay = () => {
    if (balance < total) { showToast('Недостаточно средств', 'error'); return; }
    deduct(total);
    const receiptData = {
      id: 'EVT-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      type: 'event',
      icon: isConcert ? '🎵' : '⚽',
      title: event.title,
      detail: `${fmtDate(event.date)} · ${event.time}`,
      info: `${event.venue} · ${selectedSection.name} · ${qty} билет(а)`,
      total,
      date: new Date().toLocaleString('ru-KZ')
    };
    addBooking(receiptData);
    setShowPayModal(false);
    setReceipt(receiptData);
  };

  return (
    <>
      <main className="page-wrapper" style={{ background: '#0A0814' }}>
        {/* HERO */}
        <section style={{ position: 'relative', height: 520, overflow: 'hidden' }}>
          <img src={event.heroImage} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(0deg, #0A0814 0%, rgba(10,8,20,0.6) 50%, rgba(10,8,20,0.3) 100%)` }} />
          <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 100%, ${glow} 0%, transparent 60%)` }} />
          <div className="container" style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', padding: '0 24px 48px' }}>
            <Link to="/events" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16, transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = accent2}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}>
              ← Все события
            </Link>
            <span style={{ display: 'inline-block', padding: '5px 14px', borderRadius: 9999, background: accent + 'dd', color: '#fff', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em', marginBottom: 12 }}>
              {isConcert ? '🎵 КОНЦЕРТ' : '⚡ СПОРТ'} · {event.subtitle}
            </span>
            <h1 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, marginBottom: 18, textShadow: `0 0 40px ${glow}` }}>
              {event.title}
            </h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, fontSize: '0.9rem', color: 'rgba(255,255,255,0.65)' }}>
              <span>📅 {fmtDate(event.date)} · {event.time}</span>
              <span>📍 {event.venue}, {event.city}</span>
              <span>🎟 {fmt(event.seatsLeft)} мест осталось</span>
            </div>
          </div>
        </section>

        {/* CONTENT */}
        <section style={{ padding: '60px 0 80px' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 40, alignItems: 'start' }}>
              {/* LEFT */}
              <div>
                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: 32, marginBottom: 28 }}>
                  <h2 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '1.4rem', marginBottom: 14 }}>О событии</h2>
                  <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, fontSize: '0.95rem' }}>{event.description}</p>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: 32, marginBottom: 28 }}>
                  <h2 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '1.4rem', marginBottom: 18 }}>Место проведения</h2>
                  <div style={{ display: 'flex', gap: 12, color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginBottom: 8 }}>
                    <span>🏟</span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#fff', marginBottom: 2 }}>{event.venue}</div>
                      <div>{event.address}</div>
                    </div>
                  </div>
                </div>

                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: 32 }}>
                  <h2 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '1.4rem', marginBottom: 18 }}>Выберите секцию</h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {(event.sections || []).map((sec, i) => (
                      <button key={i} onClick={() => setSelectedSection(sec)} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '16px 20px', borderRadius: 14,
                        border: selectedSection?.name === sec.name ? `2px solid ${sec.color}` : '1.5px solid rgba(255,255,255,0.1)',
                        background: selectedSection?.name === sec.name ? `${sec.color}20` : 'rgba(255,255,255,0.03)',
                        color: '#fff', cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <div style={{ width: 12, height: 12, borderRadius: '50%', background: sec.color }} />
                          <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{sec.name}</span>
                        </div>
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: sec.color, fontSize: '1.05rem' }}>
                          {fmt(sec.price)} ₸
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT — BOOKING PANEL */}
              <div style={{ position: 'sticky', top: 88 }}>
                <div style={{ background: '#12082A', border: `1px solid rgba(255,255,255,0.1)`, borderRadius: 24, padding: '28px 26px', boxShadow: `0 30px 80px rgba(0,0,0,0.5)` }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', color: '#fff', fontSize: '1.3rem', marginBottom: 22 }}>Бронирование</h3>

                  {selectedSection ? (
                    <div style={{ background: `${selectedSection.color}15`, border: `1px solid ${selectedSection.color}40`, borderRadius: 12, padding: '14px 16px', marginBottom: 20 }}>
                      <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>Выбрана секция</div>
                      <div style={{ fontWeight: 700, color: '#fff', fontSize: '1rem' }}>{selectedSection.name}</div>
                      <div style={{ color: selectedSection.color, fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700 }}>{fmt(selectedSection.price)} ₸ / билет</div>
                    </div>
                  ) : (
                    <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '14px 16px', marginBottom: 20, textAlign: 'center', color: 'rgba(255,255,255,0.35)', fontSize: '0.88rem' }}>
                      Выберите секцию слева
                    </div>
                  )}

                  {/* QTY */}
                  <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>Количество билетов</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 36, height: 36, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.15)', background: 'transparent', color: '#fff', fontSize: '1.2rem', cursor: 'pointer' }}>-</button>
                      <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.2rem', minWidth: 24, textAlign: 'center' }}>{qty}</span>
                      <button onClick={() => setQty(q => Math.min(10, q + 1))} style={{ width: 36, height: 36, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.15)', background: 'transparent', color: '#fff', fontSize: '1.2rem', cursor: 'pointer' }}>+</button>
                    </div>
                  </div>

                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 18, marginBottom: 22 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
                      <span>Билетов: {qty}</span>
                      <span>{selectedSection ? fmt(selectedSection.price * qty) : '—'} ₸</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#fff' }}>
                      <span>Итого</span>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: accent2 }}>
                        {selectedSection ? fmt(total) : '—'} ₸
                      </span>
                    </div>
                  </div>

                  <button onClick={handleBuy} style={{
                    width: '100%', padding: '16px', borderRadius: 14,
                    background: selectedSection ? `linear-gradient(135deg, ${accent}, ${isConcert ? '#8B5CF6' : '#2563EB'})` : 'rgba(255,255,255,0.08)',
                    color: selectedSection ? '#fff' : 'rgba(255,255,255,0.3)',
                    fontWeight: 700, fontSize: '1rem', cursor: selectedSection ? 'pointer' : 'default',
                    boxShadow: selectedSection ? `0 8px 24px ${glow}` : 'none',
                    transition: 'all 0.2s', border: 'none'
                  }}>
                    {selectedSection ? '🎟 Купить билеты' : 'Выберите секцию'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* PAYMENT MODAL */}
      {showPayModal && (
        <div className="modal-overlay" onClick={() => setShowPayModal(false)}>
          <div className="modal-box" style={{ background: '#12082A', border: `1px solid rgba(255,255,255,0.1)` }} onClick={e => e.stopPropagation()}>
            <h3 className="modal-title" style={{ color: '#fff' }}>💳 Оплата</h3>
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 14, padding: '18px 20px', marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>
                <span>{event.title}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>
                <span>{selectedSection.name} × {qty}</span>
                <span style={{ color: '#fff' }}>{fmt(total)} ₸</span>
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 10, display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#fff' }}>
                <span>Итого</span>
                <span style={{ color: accent2 }}>{fmt(total)} ₸</span>
              </div>
            </div>
            <div style={{ marginBottom: 20, fontSize: '0.85rem' }}>
              <div style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>Баланс кошелька</div>
              <div style={{ color: balance >= total ? '#10B981' : '#EF4444', fontWeight: 700, fontSize: '1.1rem' }}>
                {fmt(balance)} ₸ {balance < total && '— недостаточно средств'}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setShowPayModal(false)} style={{ flex: 1, padding: '13px', borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.15)', background: 'transparent', color: 'rgba(255,255,255,0.6)', fontWeight: 600, cursor: 'pointer' }}>
                Отмена
              </button>
              <button onClick={handlePay} disabled={balance < total} style={{
                flex: 1, padding: '13px', borderRadius: 12,
                background: balance >= total ? `linear-gradient(135deg,${accent},${isConcert ? '#8B5CF6' : '#2563EB'})` : 'rgba(255,255,255,0.08)',
                color: balance >= total ? '#fff' : 'rgba(255,255,255,0.3)',
                fontWeight: 700, cursor: balance >= total ? 'pointer' : 'default', border: 'none'
              }}>
                Оплатить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RECEIPT */}
      {receipt && (
        <div className="modal-overlay" onClick={() => { setReceipt(null); navigate('/events'); }}>
          <div className="modal-box" style={{ background: '#12082A', border: `1px solid ${accent}40`, maxWidth: 420 }} onClick={e => e.stopPropagation()}>
            <span className="receipt-checkmark">{isConcert ? '🎵' : '🏆'}</span>
            <h3 className="receipt-title" style={{ color: '#fff' }}>Билеты куплены!</h3>
            <p className="receipt-sub">Чек #{receipt.id}</p>
            <div className="receipt-details" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {[
                ['Событие', receipt.title],
                ['Дата', `${fmtDate(event.date)} · ${event.time}`],
                ['Место', event.venue],
                ['Секция', `${selectedSection.name} × ${qty}`],
                ['Итого', fmt(receipt.total) + ' ₸'],
              ].map(([k, v]) => (
                <div className="receipt-row" key={k}>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.83rem' }}>{k}</span>
                  <span style={{ fontWeight: 600, color: '#fff', fontSize: '0.83rem' }}>{v}</span>
                </div>
              ))}
            </div>
            <button className="receipt-btn" style={{ background: `linear-gradient(135deg,${accent},${isConcert ? '#8B5CF6' : '#2563EB'})`, boxShadow: `0 8px 24px ${glow}` }}
              onClick={() => { setReceipt(null); navigate('/events'); }}>
              Готово
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default EventDetailPage;
