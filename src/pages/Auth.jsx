import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { ROLE_HOME } from '../lib/constants.js';
import useTitle from '../lib/useTitle.js';

const DEMO = [['kullanici@demo.com', 'Kullanıcı'], ['danisman@demo.com', 'Danışman'], ['admin@demo.com', 'Admin']];

export default function Auth({ reg }) {
  const c = useApp();
  const { state } = useLocation();
  const [f, setF] = useState({ name: '', email: '', pw: '', role: 'user' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  useTitle(reg ? 'Kayıt Ol' : 'Giriş Yap');
  if (c.me) return <Navigate to={(state && state.from) || ROLE_HOME[c.me.role]} replace />;

  const set = k => e => setF({ ...f, [k]: e.target.value });
  const submit = async () => {
    setErr(''); setBusy(true);
    const e = await (reg ? c.register(f) : c.login(f.email, f.pw));
    setBusy(false);
    if (e) setErr(e);
  };
  return (
    <main className="wrap sec narrow">
      <h1>{reg ? 'Kayıt Ol' : 'Giriş Yap'}</h1>
      <div className="box f">
        {reg && <input placeholder="Ad Soyad" value={f.name} onChange={set('name')} />}
        <input placeholder="E-posta" value={f.email} onChange={set('email')} />
        <input type="password" placeholder="Şifre" value={f.pw} onChange={set('pw')} />
        {reg && <select value={f.role} onChange={set('role')}><option value="user">Kullanıcı</option><option value="agent">Danışman</option></select>}
        {err && <div className="err" role="alert">{err}</div>}
        <button className="btn" disabled={busy} onClick={submit}>{reg ? 'Hesap oluştur' : 'Giriş yap'}</button>
        {!reg && (
          <div className="loc">Demo hesaplar (şifre Demo1234!):
            <div className="chips">{DEMO.map(([e, n]) => <span key={e} style={{ cursor: 'pointer' }} onClick={() => setF({ ...f, email: e, pw: 'Demo1234!' })}>{n}</span>)}</div>
          </div>
        )}
      </div>
    </main>
  );
}
