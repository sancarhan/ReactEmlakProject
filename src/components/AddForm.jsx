import { useState } from 'react';
import { TYPES } from '../lib/constants.js';

const EMPTY = { title: '', city: 'Manisa', district: '', cat: 'Konut', type: 'Daire', mode: 'Satılık', price: '', m2: '', beds: 2, baths: 1 };

export default function AddForm({ onSave }) {
  const [f, setF] = useState(EMPTY);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const setCat = e => setF({ ...f, cat: e.target.value, type: TYPES[e.target.value][0] });
  const save = async () => {
    if (!f.title || !f.price || !f.m2) return;
    const ok = await onSave({ ...f, price: +f.price, m2: +f.m2, beds: +f.beds, baths: +f.baths, feat: ['Yeni ilan'] });
    if (ok) setF({ ...f, title: '', price: '', m2: '' });
  };
  return (
    <div className="box f" style={{ marginBottom: 24 }}>
      <h4>Yeni ilan ekle</h4>
      <input placeholder="Başlık" value={f.title} onChange={set('title')} />
      <div className="two" style={{ gap: 10 }}>
        <input placeholder="Şehir" value={f.city} onChange={set('city')} />
        <input placeholder="İlçe" value={f.district} onChange={set('district')} />
      </div>
      <div className="two" style={{ gap: 10 }}>
        <select value={f.cat} onChange={setCat}>{Object.keys(TYPES).map(x => <option key={x}>{x}</option>)}</select>
        <select value={f.type} onChange={set('type')}>{TYPES[f.cat].map(x => <option key={x}>{x}</option>)}</select>
      </div>
      <div className="two" style={{ gap: 10 }}>
        <select value={f.mode} onChange={set('mode')}><option>Satılık</option><option>Kiralık</option></select>
        <input type="number" placeholder="Fiyat ₺" value={f.price} onChange={set('price')} />
      </div>
      <div className="two" style={{ gap: 10 }}>
        <input type="number" placeholder="m²" value={f.m2} onChange={set('m2')} />
        <input type="number" placeholder="Yatak odası" value={f.beds} onChange={set('beds')} />
      </div>
      <button className="btn" onClick={save}>Kaydet</button>
    </div>
  );
}
