import { Link, Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';

export default function Guard({ role, children }) {
  const { me } = useApp();
  const { pathname } = useLocation();
  if (!me) return <Navigate to="/giris" state={{ from: pathname }} replace />;
  if (me.role !== role) {
    return (
      <main className="wrap sec narrow">
        <h2>Bu sayfaya erişim yetkiniz yok.</h2>
        <Link className="btn" style={{ textDecoration: 'none' }} to="/">Ana sayfa</Link>
      </main>
    );
  }
  return children;
}
