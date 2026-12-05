import { useState } from 'react';
import { useApp } from '../context/AppContext.jsx';
import useTitle from '../lib/useTitle.js';

export default function Contact() {
  const c = useApp();
  const [f, setF] = useState({ name: '', phone: '', msg: '' });
  useTitle('İletişim');
  const send = async () => {
    if (!f.name || !f.phone || !f.msg) return c.toast('Ad, telefon ve mesaj gerekli');
    const ok = await c.addInquiry({ ...f, listing: null, email: c.me ? c.me.email : '' });
    if (ok) { setF({ name: '', phone: '', msg: '' }); c.toast('Mesajınız iletildi'); }
  };
  return (
    <main className="wrap sec narrow">
      <h1>İletişim</h1>
      <p className="loc">Atatürk Cad. No:12, Manisa · 0236 000 00 00 · info@kokleremlak.example</p>
      <div className="box f">
        <input placeholder="Ad Soyad" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
        <input placeholder="Telefon" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} />
        <textarea rows="4" placeholder="Mesajınız" value={f.msg} onChange={e => setF({ ...f, msg: e.target.value })} />
        <button className="btn" onClick={send}>Gönder</button>
      </div>
    </main>
  );
}
