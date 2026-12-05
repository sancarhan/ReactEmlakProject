import ListingManager from '../components/ListingManager.jsx';
import { Kpi, Table } from '../components/ui.jsx';
import { useApp } from '../context/AppContext.jsx';
import useTitle from '../lib/useTitle.js';
import { listingLink } from './UserPanel.jsx';

export default function AdminPanel() {
  const c = useApp();
  useTitle('Admin Paneli');
  return (
    <main className="wrap sec">
      <h1>Admin Paneli</h1>
      <Kpi items={[
        ['İlan', c.stats ? c.stats.listings : c.L.length], ['Kullanıcı', c.U.length],
        ['Danışman', c.U.filter(u => u.role === 'agent').length], ['Talep', c.stats ? c.stats.inquiries : c.I.length],
      ]} />
      <h2>Kullanıcılar</h2>
      <Table head={['Ad', 'E-posta', 'Rol']} rows={c.U.map(u => [u.name, u.email,
        <select value={u.role} disabled={u.role === 'admin'} onChange={e => c.setRole(u.id, e.target.value)}>
          <option value="user">Kullanıcı</option><option value="agent">Danışman</option>{u.role === 'admin' && <option value="admin">Admin</option>}
        </select>])} />
      <h2>Tüm ilanlar</h2>
      <ListingManager rows={c.L} showAgent />
      <h2>Talepler</h2>
      <Table head={['Ad', 'Telefon', 'İlan', 'Mesaj']} rows={c.I.map(i => [i.name, i.phone, listingLink(c.L, i.listing), i.msg || '—'])} />
    </main>
  );
}
