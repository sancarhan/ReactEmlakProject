import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Heart } from '../components/icons.jsx';
import { Cover } from '../components/ui.jsx';
import { useApp } from '../context/AppContext.jsx';
import { fmt, mediaUrl } from '../lib/format.js';
import useTitle from '../lib/useTitle.js';
import NotFound from './NotFound.jsx';

export default function Detail() {
  const { id } = useParams();
  const c = useApp();
  const l = c.L.find(x => x.id === +id);
  const [down, setDown] = useState(30);
  const [rate, setRate] = useState(3.1);
  const [yrs, setYrs] = useState(10);
  const [idx, setIdx] = useState(0);
  const [f, setF] = useState({ name: c.me ? c.me.name : '', phone: '', msg: '' });
  useTitle(l ? l.title : 'İlan bulunamadı');
  if (!l) return <NotFound />;

  const ag = l.agentInfo;
  const loan = l.price * (1 - down / 100);
  const i = rate / 100;
  const n = yrs * 12;
  const pmt = i > 0 ? loan * i / (1 - Math.pow(1 + i, -n)) : loan / n;
  const main = l.images[idx] ? { ...l, images: [l.images[idx]] } : l;

  const send = async () => {
    if (!f.name.trim() || !f.phone.trim()) return c.toast('Ad ve telefon gerekli');
    const ok = await c.addInquiry({ ...f, listing: l.id, email: c.me ? c.me.email : '' });
    if (ok) { setF({ ...f, msg: '' }); c.toast('Talebiniz alındı'); }
  };

  return (
    <main className="wrap sec">
      <div className="crumb"><Link to="/ilanlar">İlanlar</Link> / {l.cat} / {l.title}</div>
      <div className="sheet" style={{ maxHeight: 'none' }}>
        <Cover l={main}>
          <span className="tag">{l.mode} · {l.type}</span>
          <button className="fav" aria-label="Favori" aria-pressed={c.favs.includes(l.id)} onClick={() => c.toggleFav(l.id)}><Heart on={c.favs.includes(l.id)} /></button>
        </Cover>
        {l.images.length > 1 && (
          <div className="gal">
            {l.images.map((im, k) => (
              <button key={im.id} className={k === idx ? 'on' : ''} aria-label={`Görsel ${k + 1}`} onClick={() => setIdx(k)}>
                <img src={mediaUrl(im.url)} alt="" />
              </button>
            ))}
          </div>
        )}
        <div className="pad">
          <div className="big">{fmt(l.price)} ₺{l.mode === 'Kiralık' ? ' / ay' : ''}</div>
          <h1 style={{ margin: '4px 0', fontSize: 28 }}>{l.title}</h1>
          <div className="loc">{l.district}, {l.city} · {l.m2} m²{l.beds > 0 && ' · ' + l.beds + ' yatak'}</div>
          {l.description && <p>{l.description}</p>}
          <div className="chips">{l.feat.map(x => <span key={x}>{x}</span>)}</div>
          <div className="two">
            {l.mode === 'Satılık' ? (
              <div className="box"><h4>Kredi hesaplayıcı</h4>
                <div className="f">
                  <label>Peşinat: %{down}</label><input type="range" min="10" max="80" value={down} onChange={e => setDown(+e.target.value)} />
                  <label>Aylık faiz: %{rate}</label><input type="range" min="0.5" max="5" step="0.1" value={rate} onChange={e => setRate(+e.target.value)} />
                  <label>Vade: {yrs} yıl</label><input type="range" min="1" max="20" value={yrs} onChange={e => setYrs(+e.target.value)} />
                </div>
                <div style={{ marginTop: 12 }}>Aylık taksit</div>
                <div className="big">{fmt(Math.round(pmt))} ₺</div>
              </div>
            ) : (
              <div className="box"><h4>Kiralama bilgisi</h4>
                <p className="loc">Depozito genellikle 1–2 aylık kira bedelidir.</p>
                <div className="big">{fmt(l.price * 12)} ₺ / yıl</div>
              </div>
            )}
            <div className="box"><h4>Danışman: {ag ? ag.name : '—'}</h4>
              {ag && <p className="loc" style={{ margin: '0 0 10px' }}>{ag.phone}</p>}
              <div className="f">
                <input placeholder="Ad Soyad" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
                <input placeholder="Telefon" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} />
                <textarea rows="2" placeholder="Mesajınız" value={f.msg} onChange={e => setF({ ...f, msg: e.target.value })} />
                <button className="btn" onClick={send}>Bilgi talep et</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
