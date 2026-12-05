import { Avatar } from '../components/ui.jsx';
import { useApp } from '../context/AppContext.jsx';
import useTitle from '../lib/useTitle.js';

export default function Agents() {
  const { agents } = useApp();
  useTitle('Danışmanlarımız');
  return (
    <main className="wrap sec">
      <h1>Danışmanlarımız</h1>
      <div className="ppl">
        {agents.map(a => (
          <div className="box" key={a.id}>
            <Avatar u={a} />
            <h3 style={{ margin: '10px 0 2px' }}>{a.name}</h3>
            <div className="loc">{a.phone}</div>
            <p>{a.bio}</p>
            <b>{a.listing_count} aktif ilan</b>
          </div>
        ))}
      </div>
    </main>
  );
}
