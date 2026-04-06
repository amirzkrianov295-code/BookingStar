import { useState } from 'react';
import { useBalance } from '../context/BalanceContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Footer from '../components/common/Footer';

const QUICK_AMOUNTS = [5000, 10000, 25000, 50000, 100000];
const CARD_BRANDS = ['Visa', 'Mastercard', 'Kaspi'];
const CARD_COLORS = [
  'linear-gradient(135deg,#1a1a2e,#16213e)',
  'linear-gradient(135deg,#0f3460,#533483)',
  'linear-gradient(135deg,#B5892A,#7a5c10)',
  'linear-gradient(135deg,#c2440e,#7a1c00)',
  'linear-gradient(135deg,#1a472a,#2d6a4f)',
];

const fmt = (n) => new Intl.NumberFormat('ru-KZ').format(n);

const formatDate = (iso) => new Date(iso).toLocaleDateString('ru-RU', {
  day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit',
});

const maskCard = (num) => `•••• •••• •••• ${num.slice(-4)}`;

const generateCardNumber = () => {
  return Array.from({ length: 16 }, () => Math.floor(Math.random() * 10)).join('');
};

const WalletPage = () => {
  const { balance, transactions, topUp } = useBalance();
  const { showToast } = useToast();
  const { user, setAuthModal } = useAuth();
  const navigate = useNavigate();
  const [cards, setCards] = useLocalStorage('bookingstar_cards', []);
  const [selectedAmount, setSelectedAmount] = useState(10000);
  const [customAmount, setCustomAmount] = useState('');
  const [activeCard, setActiveCard] = useState(0);
  const [showAddCard, setShowAddCard] = useState(false);
  const [activeTab, setActiveTab] = useState('topup'); // 'topup' | 'history'
  const [newCard, setNewCard] = useState({ name: '', number: '', expiry: '', brand: 'Visa', colorIdx: 0 });

  if (!user) return (
    <main className="page-wrapper">
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'60vh', gap:16 }}>
        <span style={{ fontSize:'3rem' }}>💳</span>
        <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.8rem' }}>Войдите в аккаунт</h2>
        <p style={{ color:'var(--muted)' }}>Управляйте балансом и картами</p>
        <button onClick={() => setAuthModal('login')} style={{ padding:'12px 28px', background:'var(--cin-accent)', color:'#fff', borderRadius:999, fontWeight:700 }}>
          Войти
        </button>
      </div>
    </main>
  );

  const handleTopUp = () => {
    const amount = customAmount ? parseInt(customAmount) : selectedAmount;
    if (!amount || amount < 100) { showToast('Минимальная сумма — 100 ₸', 'error'); return; }
    if (cards.length === 0) { showToast('Добавьте карту для пополнения', 'error'); setShowAddCard(true); return; }
    topUp(amount);
    showToast(`✅ Баланс пополнен на ${fmt(amount)} ₸`, 'success');
    setCustomAmount('');
  };

  const handleAddCard = () => {
    if (!newCard.name.trim()) { showToast('Введите имя владельца', 'error'); return; }
    if (!newCard.expiry.match(/^\d{2}\/\d{2}$/)) { showToast('Формат срока: MM/YY', 'error'); return; }
    const card = {
      id: Date.now(),
      number: generateCardNumber(),
      name: newCard.name.toUpperCase(),
      expiry: newCard.expiry,
      brand: newCard.brand,
      colorIdx: newCard.colorIdx,
    };
    setCards(prev => [...prev, card]);
    setShowAddCard(false);
    setNewCard({ name: '', number: '', expiry: '', brand: 'Visa', colorIdx: 0 });
    showToast('💳 Карта успешно добавлена', 'success');
  };

  const handleRemoveCard = (id) => {
    setCards(prev => prev.filter(c => c.id !== id));
    setActiveCard(0);
    showToast('Карта удалена', 'info');
  };

  const debitBalance = transactions.filter(t => t.type === 'deduct').reduce((s, t) => s + t.amount, 0);
  const creditBalance = transactions.filter(t => t.type === 'topup').reduce((s, t) => s + t.amount, 0);

  return (
    <>
      <main className="page-wrapper">
        <section className="section" style={{ paddingTop: 40 }}>
          <div className="container" style={{ maxWidth: 720 }}>

            {/* ── BALANCE CARD ── */}
            <div className="wallet-card" style={{ marginBottom: 32 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <p className="wallet-card__label">Основной баланс</p>
                  <p className="wallet-card__amount">{fmt(balance)}</p>
                  <p className="wallet-card__currency">тенге · KZT</p>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.45)', marginBottom:6, letterSpacing:'0.1em' }}>BOOKINGSTAR</div>
                  <div style={{ fontSize:'1.4rem' }}>⭐</div>
                </div>
              </div>
              <div style={{ display:'flex', gap:24, marginTop:24, paddingTop:20, borderTop:'1px solid rgba(255,255,255,0.15)' }}>
                <div>
                  <div style={{ fontSize:'0.7rem', color:'rgba(255,255,255,0.45)', marginBottom:2, letterSpacing:'0.1em' }}>ПОПОЛНЕНО</div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:'1.1rem', color:'rgba(255,255,255,0.9)', fontWeight:700 }}>+{fmt(creditBalance)} ₸</div>
                </div>
                <div>
                  <div style={{ fontSize:'0.7rem', color:'rgba(255,255,255,0.45)', marginBottom:2, letterSpacing:'0.1em' }}>ПОТРАЧЕНО</div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:'1.1rem', color:'rgba(255,255,255,0.7)', fontWeight:700 }}>−{fmt(debitBalance)} ₸</div>
                </div>
              </div>
            </div>

            {/* ── CARDS ── */}
            <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-xl)', padding:28, marginBottom:24 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.25rem', fontWeight:700 }}>Мои карты</h3>
                <button onClick={() => setShowAddCard(true)} style={{ padding:'8px 18px', borderRadius:999, background:'var(--cin-accent)', color:'#fff', fontSize:'0.82rem', fontWeight:700, border:'none', cursor:'pointer' }}>
                  + Добавить
                </button>
              </div>

              {cards.length === 0 ? (
                <div style={{ textAlign:'center', padding:'32px 0', color:'var(--muted)', fontSize:'0.88rem' }}>
                  <div style={{ fontSize:'2.5rem', marginBottom:10 }}>💳</div>
                  <div>Нет привязанных карт</div>
                  <button onClick={() => setShowAddCard(true)} style={{ marginTop:12, padding:'8px 20px', borderRadius:999, border:'1.5px solid var(--cin-accent)', color:'var(--cin-accent)', fontSize:'0.82rem', fontWeight:600, background:'transparent', cursor:'pointer' }}>
                    Добавить карту
                  </button>
                </div>
              ) : (
                <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                  {cards.map((card, i) => (
                    <div key={card.id} onClick={() => setActiveCard(i)} style={{
                      borderRadius:16, padding:'18px 22px', cursor:'pointer',
                      background: activeCard === i ? CARD_COLORS[card.colorIdx] : 'var(--bg)',
                      border: activeCard === i ? 'none' : '1.5px solid var(--border)',
                      color: activeCard === i ? '#fff' : 'var(--text)',
                      transition:'all 0.2s',
                      display:'flex', alignItems:'center', justifyContent:'space-between',
                      boxShadow: activeCard === i ? '0 8px 24px rgba(0,0,0,0.2)' : 'none',
                    }}>
                      <div style={{ display:'flex', alignItems:'center', gap:14 }}>
                        <span style={{ fontSize:'1.6rem' }}>{card.brand === 'Visa' ? '💳' : card.brand === 'Mastercard' ? '💳' : '🟠'}</span>
                        <div>
                          <div style={{ fontWeight:700, fontSize:'0.95rem', fontFamily:'var(--font-accent)', letterSpacing:'0.05em' }}>
                            {maskCard(card.number)}
                          </div>
                          <div style={{ fontSize:'0.72rem', opacity:0.65, marginTop:3 }}>{card.name} · {card.expiry} · {card.brand}</div>
                        </div>
                      </div>
                      <button onClick={(e) => { e.stopPropagation(); handleRemoveCard(card.id); }} style={{ background:'transparent', border:'none', cursor:'pointer', color: activeCard === i ? 'rgba(255,255,255,0.5)' : 'var(--light)', fontSize:'1rem', padding:'4px 8px', borderRadius:6, transition:'color 0.15s' }}>✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ── TABS ── */}
            <div style={{ display:'flex', gap:0, background:'var(--bg)', borderRadius:14, padding:4, marginBottom:24, border:'1px solid var(--border)' }}>
              {[['topup','💰 Пополнить'],['history','📋 История']].map(([val, label]) => (
                <button key={val} onClick={() => setActiveTab(val)} style={{
                  flex:1, padding:'10px 0', borderRadius:10, border:'none', cursor:'pointer',
                  background: activeTab === val ? 'var(--surface)' : 'transparent',
                  fontWeight: activeTab === val ? 700 : 500,
                  color: activeTab === val ? 'var(--cin-accent)' : 'var(--muted)',
                  fontSize:'0.88rem', transition:'all 0.2s',
                  boxShadow: activeTab === val ? 'var(--shadow-sm)' : 'none',
                }}>
                  {label}
                </button>
              ))}
            </div>

            {/* ── TOP-UP TAB ── */}
            {activeTab === 'topup' && (
              <div style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:'var(--radius-xl)', padding:28 }}>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.2rem', marginBottom:20 }}>Пополнить баланс</h3>

                <div className="topup-amounts" style={{ marginBottom:20 }}>
                  {QUICK_AMOUNTS.map(a => (
                    <button key={a} className={`topup-btn${selectedAmount === a && !customAmount ? ' active' : ''}`}
                      onClick={() => { setSelectedAmount(a); setCustomAmount(''); }}>
                      {fmt(a)} ₸
                    </button>
                  ))}
                </div>

                <input type="number" className="form-input" placeholder="Своя сумма (минимум 100 ₸)"
                  value={customAmount} onChange={e => setCustomAmount(e.target.value)}
                  style={{ marginBottom:20 }} />

                {cards.length > 0 && (
                  <div style={{ fontSize:'0.8rem', color:'var(--muted)', marginBottom:16, display:'flex', alignItems:'center', gap:8 }}>
                    <span>Карта:</span>
                    <span style={{ fontWeight:600, color:'var(--text)' }}>{maskCard(cards[activeCard]?.number || '0000')}</span>
                  </div>
                )}

                <button className="btn-topup" onClick={handleTopUp} style={{ width:'100%' }}>
                  Пополнить {fmt(customAmount ? parseInt(customAmount) || 0 : selectedAmount)} ₸
                </button>
              </div>
            )}

            {/* ── HISTORY TAB ── */}
            {activeTab === 'history' && (
              <div>
                {transactions.length === 0 ? (
                  <div style={{ textAlign:'center', padding:'48px 0', color:'var(--muted)' }}>
                    <div style={{ fontSize:'2.5rem', marginBottom:12 }}>📭</div>
                    <div>Транзакций пока нет</div>
                  </div>
                ) : (
                  <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                    {transactions.map(t => (
                      <div key={t.id} style={{
                        background:'var(--surface)', border:'1px solid var(--border)',
                        borderRadius:'var(--radius-md)', padding:'14px 20px',
                        display:'flex', justifyContent:'space-between', alignItems:'center',
                      }}>
                        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                          <span style={{
                            width:36, height:36, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem',
                            background: t.type === 'topup' ? '#ECFDF5' : '#EFF6FF',
                          }}>
                            {t.type === 'topup' ? '↓' : '↑'}
                          </span>
                          <div>
                            <div style={{ fontWeight:600, fontSize:'0.9rem' }}>{t.label || (t.type === 'topup' ? 'Пополнение' : 'Оплата')}</div>
                            <div style={{ fontSize:'0.72rem', color:'var(--light)', marginTop:2 }}>{formatDate(t.date)}</div>
                          </div>
                        </div>
                        <span style={{
                          fontFamily:'var(--font-display)', fontSize:'1.1rem', fontWeight:700,
                          color: t.type === 'topup' ? '#16A34A' : 'var(--cin-accent)',
                        }}>
                          {t.type === 'topup' ? '+' : '−'}{fmt(t.amount)} ₸
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* ── ADD CARD MODAL ── */}
      {showAddCard && (
        <div className="modal-overlay" onClick={() => setShowAddCard(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()} style={{ maxWidth: 400 }}>
            <button className="modal-box__close" onClick={() => setShowAddCard(false)}>✕</button>
            <span className="modal-box__icon">💳</span>
            <h2 className="modal-box__title">Добавить карту</h2>
            <p className="modal-box__sub">Карта для пополнения кошелька</p>

            {/* Card preview */}
            <div style={{
              borderRadius:16, padding:'20px 22px', marginBottom:20,
              background: CARD_COLORS[newCard.colorIdx], color:'#fff', minHeight:100,
              transition:'background 0.3s',
            }}>
              <div style={{ fontSize:'0.65rem', letterSpacing:'0.15em', opacity:0.6, marginBottom:8 }}>BOOKINGSTAR CARD</div>
              <div style={{ fontFamily:'var(--font-accent)', fontSize:'1.1rem', letterSpacing:'0.1em', marginBottom:14 }}>
                •••• •••• •••• ••••
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.8rem' }}>
                <span style={{ opacity:0.7 }}>{newCard.name || 'ИМЯ ВЛАДЕЛЬЦА'}</span>
                <span style={{ opacity:0.7 }}>{newCard.expiry || 'MM/YY'}</span>
              </div>
            </div>

            {/* Color picker */}
            <div style={{ display:'flex', gap:8, marginBottom:16 }}>
              {CARD_COLORS.map((c, i) => (
                <button key={i} onClick={() => setNewCard(p => ({ ...p, colorIdx: i }))} style={{
                  width:28, height:28, borderRadius:'50%', background:c, border: newCard.colorIdx === i ? '3px solid var(--cin-accent)' : '2px solid transparent',
                  cursor:'pointer', transition:'border 0.15s',
                }} />
              ))}
            </div>

            <div className="form-group">
              <label className="form-label">Имя владельца</label>
              <input className="form-input" placeholder="Введите имя владельца" value={newCard.name}
                onChange={e => setNewCard(p => ({ ...p, name: e.target.value.toUpperCase() }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Срок действия</label>
              <input className="form-input" placeholder="MM/YY" maxLength={5} value={newCard.expiry}
                onChange={e => {
                  let v = e.target.value.replace(/\D/g, '');
                  if (v.length >= 2) v = v.slice(0,2) + '/' + v.slice(2);
                  setNewCard(p => ({ ...p, expiry: v.slice(0,5) }));
                }} />
            </div>
            <div className="form-group">
              <label className="form-label">Платёжная система</label>
              <div style={{ display:'flex', gap:8 }}>
                {CARD_BRANDS.map(b => (
                  <button key={b} onClick={() => setNewCard(p => ({ ...p, brand: b }))} style={{
                    flex:1, padding:'10px 0', borderRadius:10, border: newCard.brand === b ? '2px solid var(--cin-accent)' : '1.5px solid var(--border)',
                    background: newCard.brand === b ? 'rgba(124,58,237,0.06)' : 'transparent',
                    color: newCard.brand === b ? 'var(--cin-accent)' : 'var(--muted)',
                    fontWeight:600, fontSize:'0.82rem', cursor:'pointer', transition:'all 0.15s',
                  }}>
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <button className="form-btn" onClick={handleAddCard}>Добавить карту</button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default WalletPage;
