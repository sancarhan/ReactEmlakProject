import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { fmt, mediaUrl } from '../lib/format.js';

function ImageManager({ l }) {
  const c = useApp();
  const onFiles = async e => {
    const files = [...e.target.files];
    e.target.value = '';
    for (const f of files) await c.uploadImage(l.id, f);
  };
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
      {l.images.map(im => (
        <div key={im.id} className="thumb">
          <img src={mediaUrl(im.url)} alt="" />
          <button aria-label="Görseli sil" onClick={() => c.deleteImage(l.id, im.id)}>×</button>
        </div>
      ))}
      <label className="btn ghost sm" style={{ cursor: 'pointer' }}>
        Görsel ekle
        <input type="file" accept="image/png,image/jpeg,image/webp" multiple hidden onChange={onFiles} />
      </label>
      <small className="loc">JPEG, PNG veya WEBP · en fazla 5 MB · en çok 8 görsel</small>
    </div>
  );
}

// Danışman ve admin panellerinde ilan listesi: görsel yönetimi, yayın durumu ve silme
export default function ListingManager({ rows, showAgent }) {
  const c = useApp();
  const [open, setOpen] = useState(null);
  const head = ['Başlık', ...(showAgent ? ['Danışman'] : []), 'Tür', 'Fiyat', 'Görsel', ''];
  return (
    <div className="tbl">
      <table>
        <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={head.length}>Kayıt yok</td></tr>}
          {rows.map(l => (
            <Fragment key={l.id}>
              <tr>
                <td><Link to={'/ilan/' + l.id}>{l.title}</Link>{!l.is_active && <span className="chips"><span>Pasif</span></span>}</td>
                {showAgent && <td>{l.agentInfo ? l.agentInfo.name : '—'}</td>}
                <td>{l.mode} · {l.cat}</td>
                <td>{fmt(l.price)} ₺</td>
                <td>{l.images.length}</td>
                <td style={{ display: 'flex', gap: 6 }}>
                  <button className="btn ghost sm" onClick={() => setOpen(open === l.id ? null : l.id)}>Görseller</button>
                  <button className="btn ghost sm" onClick={() => c.setListingActive(l.id, !l.is_active)}>{l.is_active ? 'Pasife al' : 'Yayınla'}</button>
                  <button className="btn ghost sm" onClick={() => window.confirm('İlan silinsin mi?') && c.deleteListing(l.id)}>Sil</button>
                </td>
              </tr>
              {open === l.id && <tr><td colSpan={head.length}><ImageManager l={l} /></td></tr>}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
