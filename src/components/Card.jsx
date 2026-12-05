import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { fmt } from '../lib/format.js';
import { Heart } from './icons.jsx';
import { Cover } from './ui.jsx';

export default function Card({ l }) {
  const { favs, toggleFav } = useApp();
  const nav = useNavigate();
  const fav = favs.includes(l.id);
  return (
    <article className="card" onClick={() => nav('/ilan/' + l.id)}>
      <Cover l={l}>
        <span className={'tag ' + (l.mode === 'Kiralık' ? 'k' : '')}>{l.mode} · {l.cat}</span>
        <button className="fav" aria-label="Favori" aria-pressed={fav} onClick={e => { e.stopPropagation(); toggleFav(l.id); }}>
          <Heart on={fav} />
        </button>
      </Cover>
      <div className="body">
        <div className="price">{fmt(l.price)} ₺{l.mode === 'Kiralık' ? ' / ay' : ''}</div>
        <h3><Link to={'/ilan/' + l.id} onClick={e => e.stopPropagation()}>{l.title}</Link></h3>
        <div className="loc">{l.district}, {l.city}</div>
        <div className="meta"><span>{l.m2} m²</span>{l.beds > 0 && <span>{l.beds} yatak</span>}<span>{l.type}</span></div>
      </div>
    </article>
  );
}
