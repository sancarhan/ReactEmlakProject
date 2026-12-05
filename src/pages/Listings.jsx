import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card.jsx';
import { useApp } from '../context/AppContext.jsx';
import { FILTERS, SUB } from '../lib/constants.js';
import useTitle from '../lib/useTitle.js';
import NotFound from './NotFound.jsx';

const PAGE = 12;

export default function Listings({ filter }) {
  const { L } = useApp();
  const nav = useNavigate();
  const [q, setQ] = useState({ city: '', max: '', m2: '', beds: '' });
  const [sort, setSort] = useState('new');
  const [shown, setShown] = useState(PAGE);
  const label = filter && SUB.find(s => s[0] === filter);
  useTitle(label ? label[1] + ' İlanlar' : 'İlanlar');
  if (filter && !FILTERS[filter]) return <NotFound />;

  const upd = patch => { setQ({ ...q, ...patch }); setShown(PAGE); };
  const cities = [...new Set(L.map(x => x.city))].sort();
  let list = L.filter(l => (!filter || FILTERS[filter](l)) && (!q.city || l.city === q.city)
    && (!q.max || l.price <= +q.max) && (!q.m2 || l.m2 >= +q.m2) && (!q.beds || l.beds >= +q.beds));
  if (sort === 'lo') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'hi') list = [...list].sort((a, b) => b.price - a.price);
  if (sort === 'm2') list = [...list].sort((a, b) => b.m2 - a.m2);

  return (
    <main className="wrap sec">
      <h1 style={{ margin: '0 0 14px' }}>İlanlar{label && ' · ' + label[1]}</h1>
      <div className="tabs" style={{ flexWrap: 'wrap' }}>
        <button className={!filter ? 'on' : ''} onClick={() => nav('/ilanlar')}>Tümü</button>
        {SUB.map(([slug, name]) => <button key={slug} className={filter === slug ? 'on' : ''} onClick={() => nav('/ilanlar/' + slug)}>{name}</button>)}
      </div>
      <div className="search">
        <div><label>Şehir</label>
          <select value={q.city} onChange={e => upd({ city: e.target.value })}><option value="">Tümü</option>{cities.map(x => <option key={x}>{x}</option>)}</select></div>
        <div><label>Maks. fiyat (₺)</label><input type="number" value={q.max} onChange={e => upd({ max: e.target.value })} /></div>
        <div><label>Min. m²</label><input type="number" value={q.m2} onChange={e => upd({ m2: e.target.value })} /></div>
        <div><label>Min. yatak odası</label>
          <select value={q.beds} onChange={e => upd({ beds: e.target.value })}><option value="">Fark etmez</option>{[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}+</option>)}</select></div>
        <div><label>Sırala</label>
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="new">En yeni</option><option value="lo">Fiyat: artan</option><option value="hi">Fiyat: azalan</option><option value="m2">En geniş</option>
          </select></div>
      </div>
      <div className="bar"><h2>{list.length} ilan</h2></div>
      <div className="grid" style={{ paddingBottom: 20 }}>
        {list.length ? list.slice(0, shown).map(l => <Card key={l.id} l={l} />) : <div className="empty">Bu kriterlere uygun ilan yok.</div>}
      </div>
      {list.length > shown && (
        <div style={{ textAlign: 'center', paddingBottom: 50 }}>
          <button className="btn ghost" onClick={() => setShown(shown + PAGE)}>Daha fazla göster ({list.length - shown})</button>
        </div>
      )}
    </main>
  );
}
