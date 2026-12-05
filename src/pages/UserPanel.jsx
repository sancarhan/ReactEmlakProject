import { Link } from 'react-router-dom';
import Card from '../components/Card.jsx';
import { Kpi, Table } from '../components/ui.jsx';
import { useApp } from '../context/AppContext.jsx';
import useTitle from '../lib/useTitle.js';

export const listingLink = (L, id) => {
  const l = L.find(x => x.id === id);
  return l ? <Link to={'/ilan/' + id}>{l.title}</Link> : 'Genel';
};

export default function UserPanel() {
  const c = useApp();
  useTitle('Kullanıcı Paneli');
  const favL = c.L.filter(l => c.favs.includes(l.id));
  return (
    <main className="wrap sec">
      <h1>Kullanıcı Paneli</h1>
      <p className="loc">{c.me.name} · {c.me.email}</p>
      <Kpi items={[['Favori', favL.length], ['Taleplerim', c.I.length]]} />
      <h2>Favorilerim</h2>
      <div className="grid" style={{ paddingBottom: 10 }}>
        {favL.length ? favL.map(l => <Card key={l.id} l={l} />) : <div className="empty">Henüz favori yok.</div>}
      </div>
      <h2>Taleplerim</h2>
      <Table head={['İlan', 'Mesaj', 'Tarih']} rows={c.I.map(i => [listingLink(c.L, i.listing), i.msg || '—', i.at.slice(0, 10)])} />
    </main>
  );
}
