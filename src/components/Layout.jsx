import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { ROLE_HOME, ROLE_LABEL, SUB } from '../lib/constants.js';
import { Logo } from './icons.jsx';

const cls = ({ isActive }) => (isActive ? 'on' : '');

function Nav() {
  const { me, logout, dark, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const nav = useNavigate();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header>
      <div className="wrap nav">
        <Link to="/" className="logo" style={{ textDecoration: 'none', color: 'inherit' }}><Logo />Kökler Emlak</Link>
        <nav className={'links ' + (open ? 'open' : '')}>
          <NavLink to="/" end className={cls}>Ana Sayfa</NavLink>
          <div className="dd">
            <span onClick={() => nav('/ilanlar')}>İlanlar ▾</span>
            <div className="m">{SUB.map(([slug, name]) => <NavLink key={slug} to={'/ilanlar/' + slug} className={cls}>{name}</NavLink>)}</div>
          </div>
          <NavLink to="/danismanlar" className={cls}>Danışmanlarımız</NavLink>
          <NavLink to="/hakkimizda" className={cls}>Hakkımızda</NavLink>
          <NavLink to="/blog" className={cls}>Blog</NavLink>
          <NavLink to="/iletisim" className={cls}>İletişim</NavLink>
        </nav>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <button className="btn ghost sm" onClick={toggleTheme}>{dark ? 'Açık' : 'Koyu'}</button>
          {me ? (
            <>
              <Link className="btn sm" style={{ textDecoration: 'none' }} to={ROLE_HOME[me.role]}>{ROLE_LABEL[me.role]}</Link>
              <button className="btn ghost sm" onClick={() => { logout(); nav('/'); }}>Çıkış</button>
            </>
          ) : (
            <>
              <Link className="btn ghost sm" style={{ textDecoration: 'none' }} to="/giris">Giriş Yap</Link>
              <Link className="btn sm" style={{ textDecoration: 'none' }} to="/kayit">Kayıt Ol</Link>
            </>
          )}
          <button className="btn ghost sm burger" onClick={() => setOpen(!open)}>Menü</button>
        </div>
      </div>
    </header>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const { msg } = useApp();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <Nav />
      <Outlet />
      <footer><div className="wrap">© Kökler Emlak</div></footer>
      {msg && <div className="toast" role="status">{msg}</div>}
    </>
  );
}
