import { gradient, mediaUrl } from '../lib/format.js';
import { House } from './icons.jsx';

export const Avatar = ({ u }) => <div className="av" style={gradient((u.id * 70) % 360)}>{u.name[0]}</div>;

export const Kpi = ({ items }) => (
  <div className="kpi">{items.map(([label, value]) => <div key={label}><b>{value}</b>{label}</div>)}</div>
);

export function Table({ head, rows }) {
  return (
    <div className="tbl">
      <table>
        <thead><tr>{head.map(h => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.length
            ? rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)
            : <tr><td colSpan={head.length}>Kayıt yok</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

// İlan kapağı: yüklenmiş ilk görsel, yoksa renk geçişli taslak
export function Cover({ l, className = 'pic', children }) {
  const img = l.images && l.images[0];
  const style = img
    ? { backgroundImage: `url(${mediaUrl(img.url)})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : gradient(l.hue);
  return <div className={className} style={style}>{!img && <House />}{children}</div>;
}
