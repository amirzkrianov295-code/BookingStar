import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const AuthModal = () => {
  const { authModal, setAuthModal, login, register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', secretKey: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (!authModal) return null;

  const isLogin = authModal === 'login';

  const validate = () => {
    const e = {};
    if (!isLogin && !form.name.trim()) e.name = 'Введите имя';
    if (!form.email.includes('@')) e.email = 'Некорректный email';
    if (form.password.length < 6) e.password = 'Минимум 6 символов';
    if (!isLogin && form.password !== form.confirm) e.confirm = 'Пароли не совпадают';
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    const result = isLogin
      ? await login(form.email, form.password)
      : await register(form.name, form.email, form.password, form.secretKey);
    setLoading(false);
    if (!result.success) setErrors({ general: result.error });
    else setForm({ name: '', email: '', password: '', confirm: '', secretKey: '' });
  };

  return (
    <div className="modal-overlay" onClick={() => setAuthModal(null)}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button className="modal-box__close" onClick={() => setAuthModal(null)}>✕</button>
        <span className="modal-box__icon">{isLogin ? '🔑' : '✨'}</span>
        <h2 className="modal-box__title">{isLogin ? 'Добро пожаловать' : 'Создать аккаунт'}</h2>
        <p className="modal-box__sub">{isLogin ? 'Войдите в свой аккаунт BookingStar' : 'Зарегистрируйтесь бесплатно'}</p>

        {errors.general && (
          <div style={{ background: '#FEF2F2', color: '#991B1B', padding: '12px 16px', borderRadius: 10, marginBottom: 16, fontSize: '0.85rem', fontWeight: 600, borderLeft: '4px solid #EF4444' }}>
            {errors.general}
          </div>
        )}

        {!isLogin && (
          <div className="form-group">
            <label className="form-label" htmlFor="name">Имя</label>
            <input
              id="name"
              type="text"
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Алдияр"
              value={form.name}
              onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: '' })); }}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>
        )}
        
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className={`form-input ${errors.email ? 'error' : ''}`}
            placeholder="you@example.com"
            value={form.email}
            onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: '' })); }}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">Пароль</label>
          <input
            id="password"
            type="password"
            className={`form-input ${errors.password ? 'error' : ''}`}
            placeholder="••••••••"
            value={form.password}
            onChange={e => { setForm(f => ({ ...f, password: e.target.value })); setErrors(er => ({ ...er, password: '' })); }}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()}
          />
          {errors.password && <p className="form-error">{errors.password}</p>}
        </div>

        {!isLogin && (
          <div className="form-group">
            <label className="form-label" htmlFor="confirm">Повторите пароль</label>
            <input
              id="confirm"
              type="password"
              className={`form-input ${errors.confirm ? 'error' : ''}`}
              placeholder="••••••••"
              value={form.confirm}
              onChange={e => { setForm(f => ({ ...f, confirm: e.target.value })); setErrors(er => ({ ...er, confirm: '' })); }}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            />
            {errors.confirm && <p className="form-error">{errors.confirm}</p>}
          </div>
        )}

        {!isLogin && (
          <div className="form-group">
            <label className="form-label" htmlFor="secretKey">Секретный ключ Админа (опционально)</label>
            <input
              id="secretKey"
              type="password"
              className={`form-input ${errors.secretKey ? 'error' : ''}`}
              placeholder="Для создания прав администратора"
              value={form.secretKey}
              onChange={e => { setForm(f => ({ ...f, secretKey: e.target.value })); setErrors(er => ({ ...er, secretKey: '' })); }}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            />
            {errors.secretKey && <p className="form-error">{errors.secretKey}</p>}
          </div>
        )}

        <button className="form-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? '...' : isLogin ? 'Войти' : 'Зарегистрироваться'}
        </button>

        <p className="modal-box__switch">
          {isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}
          <button onClick={() => { setAuthModal(isLogin ? 'register' : 'login'); setErrors({}); setForm({ name: '', email: '', password: '', confirm: '', secretKey: '' }); }}>
            {isLogin ? 'Регистрация' : 'Войти'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
