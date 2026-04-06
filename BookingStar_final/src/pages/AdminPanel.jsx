import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const API_BASE = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api`;


// ─── Helpers ──────────────────────────────────────────────────────────────────
const token = () => localStorage.getItem('bookingstar_token');
const apiFetch = (url, opts = {}) =>
  fetch(url, { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token()}` }, ...opts });

// ─── Sub-components ───────────────────────────────────────────────────────────

/** Inline editable tag list (amenities, cast, tags, images) */
const TagListEditor = ({ label, values = [], onChange, placeholder = 'Добавить...' }) => {
  const [input, setInput] = useState('');
  const add = () => {
    const v = input.trim();
    if (!v) return;
    onChange([...values, v]);
    setInput('');
  };
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={labelSt}>{label}</label>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
        {values.map((v, i) => (
          <span key={i} style={{ background: '#1e3a5f', border: '1px solid #3b82f6', color: '#93c5fd', padding: '3px 10px', borderRadius: 20, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 6 }}>
            {v}
            <button onClick={() => onChange(values.filter((_, j) => j !== i))} style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '0.85rem', padding: 0 }}>×</button>
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), add())}
          placeholder={placeholder} style={{ ...inputSt, flex: 1, marginBottom: 0 }} />
        <button onClick={add} style={addBtnSt}>+ Добавить</button>
      </div>
    </div>
  );
};

/** Hotel rooms editor */
const RoomsEditor = ({ rooms = [], onChange }) => {
  const blank = { type: '', price: '', available: 10, total: 10, size: '', beds: '' };
  const update = (i, field, val) => {
    const next = rooms.map((r, j) => j === i ? { ...r, [field]: val } : r);
    onChange(next);
  };
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={labelSt}>Номера</label>
      {rooms.map((room, i) => (
        <div key={i} style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 10, padding: '14px', marginBottom: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
            <input placeholder="Тип (Стандарт, Люкс...)" value={room.type} onChange={e => update(i, 'type', e.target.value)} style={inputSt} />
            <input placeholder="Цена ₸" type="number" value={room.price} onChange={e => update(i, 'price', e.target.value)} style={inputSt} />
            <input placeholder="Размер (32 кв.м)" value={room.size} onChange={e => update(i, 'size', e.target.value)} style={inputSt} />
            <input placeholder="Кровати (Кинг-сайз)" value={room.beds} onChange={e => update(i, 'beds', e.target.value)} style={inputSt} />
            <input placeholder="Доступно" type="number" value={room.available} onChange={e => update(i, 'available', Number(e.target.value))} style={inputSt} />
            <input placeholder="Всего" type="number" value={room.total} onChange={e => update(i, 'total', Number(e.target.value))} style={inputSt} />
          </div>
          <button onClick={() => onChange(rooms.filter((_, j) => j !== i))} style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid #ef4444', color: '#ef4444', padding: '4px 12px', borderRadius: 6, cursor: 'pointer', fontSize: '0.8rem' }}>
            🗑 Удалить номер
          </button>
        </div>
      ))}
      <button onClick={() => onChange([...rooms, { ...blank }])} style={addBtnSt}>+ Добавить тип номера</button>
    </div>
  );
};

/** Cinema sessions editor for movies */
const CinemasEditor = ({ cinemas = [], onChange }) => {
  const blankSession = { time: '', label: 'Утренний', hall: '', seats: 80, available: 80 };
  const blankCinema  = { name: '', address: '', sessions: [{ ...blankSession }] };

  const updateCinema = (ci, field, val) => {
    const next = cinemas.map((c, i) => i === ci ? { ...c, [field]: val } : c);
    onChange(next);
  };
  const updateSession = (ci, si, field, val) => {
    const next = cinemas.map((c, i) => i === ci ? {
      ...c,
      sessions: c.sessions.map((s, j) => j === si ? { ...s, [field]: val } : s)
    } : c);
    onChange(next);
  };
  const addSession = (ci) => {
    const next = cinemas.map((c, i) => i === ci ? { ...c, sessions: [...c.sessions, { ...blankSession }] } : c);
    onChange(next);
  };
  const removeSession = (ci, si) => {
    const next = cinemas.map((c, i) => i === ci ? { ...c, sessions: c.sessions.filter((_, j) => j !== si) } : c);
    onChange(next);
  };
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={labelSt}>Кинотеатры и сеансы</label>
      {cinemas.map((cinema, ci) => (
        <div key={ci} style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 10, padding: 14, marginBottom: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
            <input placeholder="Название кинотеатра" value={cinema.name} onChange={e => updateCinema(ci, 'name', e.target.value)} style={inputSt} />
            <input placeholder="Адрес" value={cinema.address} onChange={e => updateCinema(ci, 'address', e.target.value)} style={inputSt} />
          </div>
          <label style={{ ...labelSt, fontSize: '0.75rem', color: '#64748b' }}>Сеансы:</label>
          {cinema.sessions.map((s, si) => (
            <div key={si} style={{ display: 'grid', gridTemplateColumns: '90px 1fr 1fr 80px 80px auto', gap: 6, marginBottom: 6, alignItems: 'center' }}>
              <input placeholder="Время" value={s.time} onChange={e => updateSession(ci, si, 'time', e.target.value)} style={{ ...inputSt, marginBottom: 0, fontSize: '0.8rem' }} />
              <input placeholder="Метка (Утренний...)" value={s.label} onChange={e => updateSession(ci, si, 'label', e.target.value)} style={{ ...inputSt, marginBottom: 0, fontSize: '0.8rem' }} />
              <input placeholder="Зал" value={s.hall} onChange={e => updateSession(ci, si, 'hall', e.target.value)} style={{ ...inputSt, marginBottom: 0, fontSize: '0.8rem' }} />
              <input placeholder="Мест" type="number" value={s.seats} onChange={e => updateSession(ci, si, 'seats', Number(e.target.value))} style={{ ...inputSt, marginBottom: 0, fontSize: '0.8rem' }} />
              <input placeholder="Своб." type="number" value={s.available} onChange={e => updateSession(ci, si, 'available', Number(e.target.value))} style={{ ...inputSt, marginBottom: 0, fontSize: '0.8rem' }} />
              <button onClick={() => removeSession(ci, si)} style={{ background: 'none', border: '1px solid #ef4444', color: '#ef4444', borderRadius: 6, cursor: 'pointer', padding: '4px 8px', fontSize: '0.75rem' }}>✕</button>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button onClick={() => addSession(ci)} style={{ ...addBtnSt, fontSize: '0.78rem', padding: '5px 10px' }}>+ Сеанс</button>
            <button onClick={() => onChange(cinemas.filter((_, i) => i !== ci))} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', color: '#ef4444', padding: '5px 10px', borderRadius: 6, cursor: 'pointer', fontSize: '0.78rem' }}>🗑 Кинотеатр</button>
          </div>
        </div>
      ))}
      <button onClick={() => onChange([...cinemas, { ...blankCinema, sessions: [{ ...blankSession }] }])} style={addBtnSt}>+ Добавить кинотеатр</button>
    </div>
  );
};

/** Event sections editor */
const SectionsEditor = ({ sections = [], onChange }) => {
  const blank = { name: '', price: '', color: '#3B82F6', available: 0, total: 0 };
  const update = (i, field, val) => onChange(sections.map((s, j) => j === i ? { ...s, [field]: val } : s));
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={labelSt}>Секции/Трибуны</label>
      {sections.map((sec, i) => (
        <div key={i} style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 10, padding: 12, marginBottom: 8 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 100px 80px 80px auto', gap: 8, alignItems: 'center' }}>
            <input placeholder="Название (Трибуна A)" value={sec.name} onChange={e => update(i, 'name', e.target.value)} style={{ ...inputSt, marginBottom: 0 }} />
            <input placeholder="Цена ₸" type="number" value={sec.price} onChange={e => update(i, 'price', e.target.value)} style={{ ...inputSt, marginBottom: 0 }} />
            <input placeholder="Своб." type="number" value={sec.available} onChange={e => update(i, 'available', Number(e.target.value))} style={{ ...inputSt, marginBottom: 0 }} />
            <input placeholder="Всего" type="number" value={sec.total} onChange={e => update(i, 'total', Number(e.target.value))} style={{ ...inputSt, marginBottom: 0 }} />
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <input type="color" value={sec.color} onChange={e => update(i, 'color', e.target.value)} style={{ width: 34, height: 34, border: 'none', borderRadius: 6, cursor: 'pointer', background: 'none' }} />
              <button onClick={() => onChange(sections.filter((_, j) => j !== i))} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', color: '#ef4444', padding: '4px 8px', borderRadius: 6, cursor: 'pointer' }}>✕</button>
            </div>
          </div>
        </div>
      ))}
      <button onClick={() => onChange([...sections, { ...blank }])} style={addBtnSt}>+ Добавить секцию</button>
    </div>
  );
};

/** Restaurant menu editor */
const MenuEditor = ({ menu = {}, onChange }) => {
  const [catInput, setCatInput] = useState('');
  const addCategory = () => {
    const v = catInput.trim();
    if (!v || menu[v]) return;
    onChange({ ...menu, [v]: [] });
    setCatInput('');
  };
  const removeCategory = (cat) => {
    const next = { ...menu };
    delete next[cat];
    onChange(next);
  };
  const addDish = (cat) => onChange({ ...menu, [cat]: [...(menu[cat] || []), { name: '', price: '', description: '' }] });
  const removeDish = (cat, i) => onChange({ ...menu, [cat]: menu[cat].filter((_, j) => j !== i) });
  const updateDish = (cat, i, field, val) => onChange({ ...menu, [cat]: menu[cat].map((d, j) => j === i ? { ...d, [field]: val } : d) });
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={labelSt}>Меню</label>
      {Object.entries(menu).map(([cat, dishes]) => (
        <div key={cat} style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 10, padding: 12, marginBottom: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontWeight: 700, color: '#93c5fd', fontSize: '0.9rem' }}>📂 {cat}</span>
            <button onClick={() => removeCategory(cat)} style={{ background: 'none', border: '1px solid #ef4444', color: '#ef4444', padding: '3px 8px', borderRadius: 6, cursor: 'pointer', fontSize: '0.75rem' }}>Удалить категорию</button>
          </div>
          {dishes.map((dish, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 90px 1fr auto', gap: 6, marginBottom: 6 }}>
              <input placeholder="Название блюда" value={dish.name} onChange={e => updateDish(cat, i, 'name', e.target.value)} style={{ ...inputSt, marginBottom: 0, fontSize: '0.8rem' }} />
              <input placeholder="₸" type="number" value={dish.price} onChange={e => updateDish(cat, i, 'price', e.target.value)} style={{ ...inputSt, marginBottom: 0, fontSize: '0.8rem' }} />
              <input placeholder="Описание" value={dish.description} onChange={e => updateDish(cat, i, 'description', e.target.value)} style={{ ...inputSt, marginBottom: 0, fontSize: '0.8rem' }} />
              <button onClick={() => removeDish(cat, i)} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', color: '#ef4444', padding: '4px 8px', borderRadius: 6, cursor: 'pointer' }}>✕</button>
            </div>
          ))}
          <button onClick={() => addDish(cat)} style={{ ...addBtnSt, fontSize: '0.78rem', padding: '5px 10px', marginTop: 4 }}>+ Блюдо</button>
        </div>
      ))}
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <input value={catInput} onChange={e => setCatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addCategory())}
          placeholder="Название категории (Закуски...)" style={{ ...inputSt, flex: 1, marginBottom: 0 }} />
        <button onClick={addCategory} style={addBtnSt}>+ Категория</button>
      </div>
    </div>
  );
};

/** Restaurant tables editor */
const TablesEditor = ({ tables = [], onChange }) => {
  const blank = { tableId: '', seats: 2, time: '18:00', available: true };
  const update = (i, field, val) => onChange(tables.map((t, j) => j === i ? { ...t, [field]: val } : t));
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={labelSt}>Столики</label>
      {tables.map((t, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '80px 60px 90px auto auto', gap: 6, marginBottom: 6, alignItems: 'center' }}>
          <input placeholder="ID (T1)" value={t.tableId} onChange={e => update(i, 'tableId', e.target.value)} style={{ ...inputSt, marginBottom: 0, fontSize: '0.8rem' }} />
          <input placeholder="Мест" type="number" value={t.seats} onChange={e => update(i, 'seats', Number(e.target.value))} style={{ ...inputSt, marginBottom: 0, fontSize: '0.8rem' }} />
          <input placeholder="Время" value={t.time} onChange={e => update(i, 'time', e.target.value)} style={{ ...inputSt, marginBottom: 0, fontSize: '0.8rem' }} />
          <label style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#94a3b8', fontSize: '0.8rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={t.available} onChange={e => update(i, 'available', e.target.checked)} />
            Своб.
          </label>
          <button onClick={() => onChange(tables.filter((_, j) => j !== i))} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #ef4444', color: '#ef4444', padding: '4px 8px', borderRadius: 6, cursor: 'pointer' }}>✕</button>
        </div>
      ))}
      <button onClick={() => onChange([...tables, { ...blank, tableId: `T${tables.length + 1}` }])} style={addBtnSt}>+ Столик</button>
    </div>
  );
};

// ─── Entity Forms ─────────────────────────────────────────────────────────────

const MovieForm = ({ data, setData }) => (
  <>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      <div><label style={labelSt}>Название</label><input required value={data.title || ''} onChange={e => setData({ ...data, title: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Жанр</label><input required value={data.genre || ''} onChange={e => setData({ ...data, genre: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Цена ₸</label><input required type="number" value={data.price !== undefined ? data.price : ''} onChange={e => setData({ ...data, price: Number(e.target.value) })} style={inputSt} /></div>
      <div><label style={labelSt}>Рейтинг (0-10)</label><input type="number" step="0.1" value={data.rating || ''} onChange={e => setData({ ...data, rating: Number(e.target.value) })} style={inputSt} /></div>
      <div><label style={labelSt}>Длительность</label><input placeholder="166 мин" value={data.duration || ''} onChange={e => setData({ ...data, duration: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Год</label><input type="number" value={data.year || ''} onChange={e => setData({ ...data, year: Number(e.target.value) })} style={inputSt} /></div>
      <div><label style={labelSt}>Возраст</label><input placeholder="16+" value={data.ageRating || ''} onChange={e => setData({ ...data, ageRating: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Режиссёр</label><input value={data.director || ''} onChange={e => setData({ ...data, director: e.target.value })} style={inputSt} /></div>
    </div>
    <div><label style={labelSt}>Постер (URL)</label><input value={data.poster || ''} onChange={e => setData({ ...data, poster: e.target.value })} style={inputSt} /></div>
    <div><label style={labelSt}>Фон / Backdrop (URL)</label><input value={data.backdrop || ''} onChange={e => setData({ ...data, backdrop: e.target.value })} style={inputSt} /></div>
    <div><label style={labelSt}>Описание</label><textarea value={data.description || ''} onChange={e => setData({ ...data, description: e.target.value })} rows={3} style={{ ...inputSt, resize: 'vertical' }} /></div>
    <TagListEditor label="Актёры" values={data.cast || []} onChange={v => setData({ ...data, cast: v })} placeholder="Имя актёра" />
    <CinemasEditor cinemas={data.cinemas || []} onChange={v => setData({ ...data, cinemas: v })} />
  </>
);

const HotelForm = ({ data, setData }) => (
  <>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      <div><label style={labelSt}>Название</label><input required value={data.name || ''} onChange={e => setData({ ...data, name: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Звёзды (1-5)</label><input type="number" min="1" max="5" value={data.stars || ''} onChange={e => setData({ ...data, stars: Number(e.target.value) })} style={inputSt} /></div>
      <div><label style={labelSt}>Рейтинг</label><input type="number" step="0.1" value={data.rating || ''} onChange={e => setData({ ...data, rating: Number(e.target.value) })} style={inputSt} /></div>
      <div><label style={labelSt}>Город</label><input value={data.city || 'Астана'} onChange={e => setData({ ...data, city: e.target.value })} style={inputSt} /></div>
      <div style={{ gridColumn: '1/-1' }}><label style={labelSt}>Адрес/Локация</label><input value={data.location || ''} onChange={e => setData({ ...data, location: e.target.value })} style={inputSt} /></div>
      <div style={{ gridColumn: '1/-1' }}><label style={labelSt}>Слоган</label><input value={data.tagline || ''} onChange={e => setData({ ...data, tagline: e.target.value })} style={inputSt} /></div>
    </div>
    <div><label style={labelSt}>Описание</label><textarea rows={3} value={data.description || ''} onChange={e => setData({ ...data, description: e.target.value })} style={{ ...inputSt, resize: 'vertical' }} /></div>
    <TagListEditor label="Фотографии (URL)" values={data.images || []} onChange={v => setData({ ...data, images: v })} placeholder="https://images.unsplash.com/..." />
    <TagListEditor label="Удобства" values={data.amenities || []} onChange={v => setData({ ...data, amenities: v })} placeholder="Wi-Fi, Бассейн..." />
    <RoomsEditor rooms={data.rooms || []} onChange={v => setData({ ...data, rooms: v })} />
  </>
);

const RestaurantForm = ({ data, setData }) => (
  <>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      <div><label style={labelSt}>Название</label><input required value={data.name || ''} onChange={e => setData({ ...data, name: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Кухня</label><input value={data.cuisine || ''} onChange={e => setData({ ...data, cuisine: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Средний чек ₸</label><input type="number" value={data.avgCheck || ''} onChange={e => setData({ ...data, avgCheck: Number(e.target.value) })} style={inputSt} /></div>
      <div><label style={labelSt}>Рейтинг</label><input type="number" step="0.1" value={data.rating || ''} onChange={e => setData({ ...data, rating: Number(e.target.value) })} style={inputSt} /></div>
      <div><label style={labelSt}>Адрес</label><input value={data.address || ''} onChange={e => setData({ ...data, address: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Город</label><input value={data.city || 'Астана'} onChange={e => setData({ ...data, city: e.target.value })} style={inputSt} /></div>
      <div style={{ gridColumn: '1/-1' }}><label style={labelSt}>Слоган</label><input value={data.tagline || ''} onChange={e => setData({ ...data, tagline: e.target.value })} style={inputSt} /></div>
    </div>
    <div><label style={labelSt}>Описание</label><textarea rows={3} value={data.description || ''} onChange={e => setData({ ...data, description: e.target.value })} style={{ ...inputSt, resize: 'vertical' }} /></div>
    <div><label style={labelSt}>Фото (URL)</label><input value={data.image || ''} onChange={e => setData({ ...data, image: e.target.value })} style={inputSt} /></div>
    <div><label style={labelSt}>Обложка (URL)</label><input value={data.coverImage || ''} onChange={e => setData({ ...data, coverImage: e.target.value })} style={inputSt} /></div>
    <TablesEditor tables={data.tables || []} onChange={v => setData({ ...data, tables: v })} />
    <MenuEditor menu={data.menu || {}} onChange={v => setData({ ...data, menu: v })} />
  </>
);

const EventForm = ({ data, setData }) => (
  <>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      <div><label style={labelSt}>Категория</label>
        <select value={data.category || 'sports'} onChange={e => setData({ ...data, category: e.target.value })} style={{ ...inputSt }}>
          <option value="sports">Спорт</option>
          <option value="concert">Концерт</option>
          <option value="theater">Театр</option>
          <option value="exhibition">Выставка</option>
        </select>
      </div>
      <div><label style={labelSt}>Заголовок</label><input required value={data.title || ''} onChange={e => setData({ ...data, title: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Подзаголовок</label><input value={data.subtitle || ''} onChange={e => setData({ ...data, subtitle: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Дата</label><input required type="date" value={data.date ? data.date.slice(0,10) : ''} onChange={e => setData({ ...data, date: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Время</label><input required type="time" value={data.time || ''} onChange={e => setData({ ...data, time: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Площадка</label><input required value={data.venue || ''} onChange={e => setData({ ...data, venue: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Адрес</label><input value={data.address || ''} onChange={e => setData({ ...data, address: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Город</label><input value={data.city || 'Астана'} onChange={e => setData({ ...data, city: e.target.value })} style={inputSt} /></div>
      <div><label style={labelSt}>Мин. цена ₸</label><input required type="number" value={data.price !== undefined ? data.price : ''} onChange={e => setData({ ...data, price: Number(e.target.value) })} style={inputSt} /></div>
      <div><label style={labelSt}>Макс. цена ₸</label><input type="number" value={data.priceMax !== undefined ? data.priceMax : ''} onChange={e => setData({ ...data, priceMax: Number(e.target.value) })} style={inputSt} /></div>
      <div><label style={labelSt}>Всего мест</label><input type="number" value={data.seatsTotal !== undefined ? data.seatsTotal : ''} onChange={e => setData({ ...data, seatsTotal: Number(e.target.value) })} style={inputSt} /></div>
      <div><label style={labelSt}>Осталось мест</label><input type="number" value={data.seatsLeft !== undefined ? data.seatsLeft : ''} onChange={e => setData({ ...data, seatsLeft: Number(e.target.value) })} style={inputSt} /></div>
    </div>
    <div><label style={labelSt}>Фото (URL)</label><input value={data.image || ''} onChange={e => setData({ ...data, image: e.target.value })} style={inputSt} /></div>
    <div><label style={labelSt}>Фон Hero (URL)</label><input value={data.heroImage || ''} onChange={e => setData({ ...data, heroImage: e.target.value })} style={inputSt} /></div>
    <div><label style={labelSt}>Описание</label><textarea rows={3} value={data.description || ''} onChange={e => setData({ ...data, description: e.target.value })} style={{ ...inputSt, resize: 'vertical' }} /></div>
    <TagListEditor label="Теги" values={data.tags || []} onChange={v => setData({ ...data, tags: v })} placeholder="Концерт, KHL..." />
    <SectionsEditor sections={data.sections || []} onChange={v => setData({ ...data, sections: v })} />
  </>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const TABS = [
  { id: 'movies',      label: '🎬 Кино',      singular: 'фильм',    key: 'movies'      },
  { id: 'hotels',      label: '🏨 Отели',     singular: 'отель',    key: 'hotels'      },
  { id: 'restaurants', label: '🍽 Рестораны', singular: 'ресторан', key: 'restaurants' },
  { id: 'events',      label: '🎵 События',   singular: 'событие',  key: 'events'      },
];

const AdminPanel = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('movies');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Modal state
  const [modal, setModal] = useState(null); // null | { mode: 'create'|'edit', data: {} }

  useEffect(() => { if (user && user.role !== 'admin') navigate('/'); }, [user, navigate]);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/${activeTab}`);
      const json = await res.json();
      if (json.success) {
        setItems(json[activeTab] || json.movies || json.hotels || json.restaurants || json.events || []);
      }
    } catch (e) { console.error(e); }
    setLoading(false);
  }, [activeTab]);

  useEffect(() => { fetchItems(); setModal(null); }, [activeTab]);

  const openCreate = () => {
    const defaults = {};
    if (activeTab === 'events') defaults.category = 'sports';
    setModal({ mode: 'create', data: defaults });
  };
  const openEdit = (item) => setModal({ mode: 'edit', data: { ...item } });
  const closeModal = () => setModal(null);

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить запись?')) return;
    await apiFetch(`${API_BASE}/${activeTab}/${id}`, { method: 'DELETE' });
    fetchItems();
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { mode, data } = modal;
      if (mode === 'create') {
        await apiFetch(`${API_BASE}/${activeTab}`, { method: 'POST', body: JSON.stringify(data) });
      } else {
        await apiFetch(`${API_BASE}/${activeTab}/${data._id}`, { method: 'PUT', body: JSON.stringify(data) });
      }
      closeModal();
      fetchItems();
    } catch (e) { console.error(e); }
    setSaving(false);
  };

  if (!user || user.role !== 'admin') return null;

  const tab = TABS.find(t => t.id === activeTab);
  const isEdit = modal?.mode === 'edit';

  const getItemTitle = (item) => item.title || item.name || '—';
  const getItemSub   = (item) => item.genre || item.city || item.cuisine || item.category || item.subtitle || '—';
  const getItemMeta  = (item) => {
    if (item.price)    return `${item.price.toLocaleString()} ₸`;
    if (item.avgCheck) return `ср. чек ${item.avgCheck.toLocaleString()} ₸`;
    if (item.stars)    return '★'.repeat(item.stars);
    if (item.date)     return item.date?.slice(0, 10);
    return '';
  };

  return (
    <div style={{ paddingTop: 80, minHeight: '100vh', background: '#080f1e', color: '#f8fafc', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px 80px' }}>

        {/* Header */}
        <div style={{ paddingTop: 32, marginBottom: 36 }}>
          <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 900, margin: 0, background: 'linear-gradient(135deg, #60a5fa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Админ — Панель
          </h1>
          <p style={{ color: '#64748b', marginTop: 6, fontSize: '0.9rem' }}>Управление всеми данными платформы BookingStar</p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 28, borderBottom: '1px solid #1e293b', paddingBottom: 0, overflowX: 'auto' }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
              padding: '10px 20px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem',
              background: 'transparent', transition: 'all 0.2s',
              color: activeTab === t.id ? '#60a5fa' : '#64748b',
              borderBottom: activeTab === t.id ? '2px solid #60a5fa' : '2px solid transparent',
              whiteSpace: 'nowrap',
            }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>{items.length} записей</span>
          </div>
          <button onClick={openCreate} style={{
            padding: '10px 22px', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', color: '#fff',
            border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem',
            boxShadow: '0 4px 16px rgba(99,102,241,0.35)', transition: 'transform 0.15s',
          }}>
            + Добавить {tab.singular}
          </button>
        </div>

        {/* Table */}
        <div style={{ background: 'rgba(15,23,42,0.8)', border: '1px solid #1e293b', borderRadius: 16, overflow: 'hidden' }}>
          {loading ? (
            <div style={{ padding: 60, textAlign: 'center', color: '#475569' }}>Загрузка...</div>
          ) : items.length === 0 ? (
            <div style={{ padding: 60, textAlign: 'center', color: '#475569' }}>
              <div style={{ fontSize: '2rem', marginBottom: 12 }}>📭</div>
              Нет данных. Нажмите «+ Добавить {tab.singular}»
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(15,23,42,0.9)', borderBottom: '1px solid #1e293b' }}>
                  {['Название', 'Жанр / Город / Тип', 'Цена / Данные', 'Действия'].map(h => (
                    <th key={h} style={{ padding: '14px 20px', color: '#475569', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.8px', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((item, i) => (
                  <tr key={item._id} style={{ borderBottom: '1px solid #0f172a', background: i % 2 === 0 ? 'transparent' : 'rgba(30,41,59,0.3)', transition: 'background 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(59,130,246,0.05)'}
                    onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(30,41,59,0.3)'}
                  >
                    <td style={{ padding: '14px 20px' }}>
                      <div style={{ fontWeight: 600, color: '#e2e8f0', fontSize: '0.9rem' }}>{getItemTitle(item)}</div>
                      {item.rating && <div style={{ color: '#f59e0b', fontSize: '0.75rem', marginTop: 2 }}>⭐ {item.rating}</div>}
                    </td>
                    <td style={{ padding: '14px 20px', color: '#94a3b8', fontSize: '0.85rem' }}>{getItemSub(item)}</td>
                    <td style={{ padding: '14px 20px', color: '#60a5fa', fontSize: '0.85rem', fontWeight: 600 }}>{getItemMeta(item)}</td>
                    <td style={{ padding: '14px 20px' }}>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button onClick={() => openEdit(item)} style={{
                          padding: '6px 14px', background: 'rgba(59,130,246,0.15)', color: '#60a5fa',
                          border: '1px solid rgba(59,130,246,0.4)', borderRadius: 8, cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600,
                        }}>✏️ Редактировать</button>
                        <button onClick={() => handleDelete(item._id)} style={{
                          padding: '6px 14px', background: 'rgba(239,68,68,0.12)', color: '#ef4444',
                          border: '1px solid rgba(239,68,68,0.3)', borderRadius: 8, cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600,
                        }}>🗑 Удалить</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* ─── Edit / Create Modal ─────────────────────────────────────────────── */}
      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', zIndex: 1000, overflowY: 'auto', padding: '40px 20px' }}>
          <div style={{ background: '#0f1929', width: '100%', maxWidth: 760, borderRadius: 20, border: '1px solid #1e3a5f', boxShadow: '0 30px 80px rgba(0,0,0,0.7)', overflow: 'hidden' }}>

            {/* Modal Header */}
            <div style={{ padding: '22px 28px', borderBottom: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(15,23,42,0.6)', position: 'sticky', top: 0, zIndex: 10 }}>
              <div>
                <h3 style={{ margin: 0, fontWeight: 800, fontSize: '1.1rem', background: 'linear-gradient(135deg, #60a5fa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {isEdit ? '✏️ Редактировать' : '+ Создать'} {tab.singular}
                </h3>
                {isEdit && <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#475569' }}>ID: {modal.data._id}</p>}
              </div>
              <button onClick={closeModal} style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#ef4444', borderRadius: 8, width: 36, height: 36, cursor: 'pointer', fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSave} style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {activeTab === 'movies'      && <MovieForm      data={modal.data} setData={d => setModal(m => ({ ...m, data: d }))} />}
              {activeTab === 'hotels'      && <HotelForm      data={modal.data} setData={d => setModal(m => ({ ...m, data: d }))} />}
              {activeTab === 'restaurants' && <RestaurantForm data={modal.data} setData={d => setModal(m => ({ ...m, data: d }))} />}
              {activeTab === 'events'      && <EventForm      data={modal.data} setData={d => setModal(m => ({ ...m, data: d }))} />}

              {/* Modal Footer */}
              <div style={{ display: 'flex', gap: 12, marginTop: 20, paddingTop: 20, borderTop: '1px solid #1e293b' }}>
                <button type="button" onClick={closeModal} style={{ flex: 1, padding: 14, background: 'rgba(100,116,139,0.15)', color: '#94a3b8', border: '1px solid #334155', borderRadius: 10, cursor: 'pointer', fontWeight: 600 }}>
                  Отмена
                </button>
                <button type="submit" disabled={saving} style={{ flex: 2, padding: 14, background: saving ? '#334155' : 'linear-gradient(135deg, #3b82f6, #8b5cf6)', color: '#fff', border: 'none', borderRadius: 10, cursor: saving ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: '0.95rem', transition: 'all 0.2s' }}>
                  {saving ? '⏳ Сохранение...' : isEdit ? '✅ Сохранить изменения' : '✅ Создать'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────
const inputSt = {
  width: '100%', padding: '10px 14px', background: '#0a1628', border: '1px solid #1e3a5f',
  borderRadius: 8, color: '#e2e8f0', fontSize: '0.875rem', outline: 'none',
  boxSizing: 'border-box', marginBottom: 0, transition: 'border-color 0.2s',
};
const labelSt = { display: 'block', marginBottom: 5, color: '#64748b', fontSize: '0.78rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' };
const addBtnSt = { padding: '7px 14px', background: 'rgba(59,130,246,0.15)', color: '#60a5fa', border: '1px solid rgba(59,130,246,0.4)', borderRadius: 8, cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600, whiteSpace: 'nowrap' };

export default AdminPanel;
