import { Link } from 'react-router-dom';
import Card from '../components/Card.jsx';
import { useApp } from '../context/AppContext.jsx';
import { FILTERS, SUB } from '../lib/constants.js';
import useTitle from '../lib/useTitle.js';

export default function Home() {
  const { L } = useApp();
  useTitle('');
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>Hayalinizdeki mülkü <span>kolayca</span> bulun.</h1>
          <p className="sub">Konut, arsa ve işyeri ilanları; uzman danışmanlar, kredi hesaplama ve tek tıkla bilgi talebi.</p>
          <div className="cats">
            {SUB.map(([slug, name]) => (
              <Link key={slug} to={'/ilanlar/' + slug}>{name}<small>{L.filter(FILTERS[slug]).length} ilan</small></Link>
            ))}
          </div>
        </div>
      </section>
      <main className="wrap">
        <div className="bar">
          <h2>Öne çıkan ilanlar</h2>
          <Link className="btn ghost sm" style={{ textDecoration: 'none' }} to="/ilanlar">Tümünü gör</Link>
        </div>
        <div className="grid">{L.slice(0, 6).map(l => <Card key={l.id} l={l} />)}</div>
      </main>
    </>
  );
}
