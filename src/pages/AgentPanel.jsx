import AddForm from '../components/AddForm.jsx';
import ListingManager from '../components/ListingManager.jsx';
import { Kpi, Table } from '../components/ui.jsx';
import { useApp } from '../context/AppContext.jsx';
import useTitle from '../lib/useTitle.js';
import { listingLink } from './UserPanel.jsx';

export default function AgentPanel() {
  const c = useApp();
  useTitle('Danışman Paneli');
  const mine = c.L.filter(l => l.agent === c.me.id);
  return (
    <main className="wrap sec">
      <h1>Danışman Paneli</h1>
      <Kpi items={[['İlanlarım', mine.length], ['Gelen talep', c.I.length], ['Okunmamış talep', c.I.filter(i => !i.is_read).length]]} />
      <AddForm onSave={c.addListing} />
      <h2>İlanlarım</h2>
      <ListingManager rows={mine} />
      <h2>Gelen talepler</h2>
      <Table head={['Ad', 'Telefon', 'İlan', 'Mesaj', '']} rows={c.I.map(i => [
        i.name, i.phone, listingLink(c.L, i.listing), i.msg || '—',
        i.is_read ? 'Okundu' : <button className="btn ghost sm" onClick={() => c.markRead(i.id)}>Okundu işaretle</button>,
      ])} />
    </main>
  );
}
