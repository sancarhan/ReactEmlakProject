import { useState } from 'react';
import { POSTS } from '../lib/constants.js';
import useTitle from '../lib/useTitle.js';

export default function Blog() {
  const [open, setOpen] = useState(0);
  useTitle('Blog');
  return (
    <main className="wrap sec" style={{ maxWidth: 760 }}>
      <h1>Blog</h1>
      {POSTS.map(p => (
        <div className="box" key={p.id} style={{ marginBottom: 14, background: 'var(--surface)', cursor: 'pointer' }} onClick={() => setOpen(open === p.id ? 0 : p.id)}>
          <small className="loc">{p.d}</small>
          <h3 style={{ margin: '4px 0' }}>{p.t}</h3>
          {open === p.id ? <p>{p.x}</p> : <span style={{ color: 'var(--brand)', fontWeight: 600 }}>Oku →</span>}
        </div>
      ))}
    </main>
  );
}
