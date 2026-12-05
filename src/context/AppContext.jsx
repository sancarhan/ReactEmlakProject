import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { api, setAuthLostHandler } from '../api.js';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const readTheme = () => { try { return localStorage.getItem('ke_theme') || ''; } catch (e) { return ''; } };

export function AppProvider({ children }) {
  const [L, setL] = useState([]);
  const [agents, setAgents] = useState([]);
  const [U, setU] = useState([]);
  const [I, setI] = useState([]);
  const [stats, setStats] = useState(null);
  const [favs, setFavs] = useState([]);
  const [me, setMe] = useState(null);
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState(readTheme);
  const [msg, setMsg] = useState('');
  const timer = useRef(null);

  useEffect(() => {
    if (theme) document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('ke_theme', theme); } catch (e) {}
  }, [theme]);

  const toast = t => {
    setMsg(t);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(''), 2600);
  };
  const fail = e => toast(e.message || 'Bir hata oluştu');
  const clearPrivate = () => { setFavs([]); setI([]); setU([]); setStats(null); };

  const loadPrivate = async u => {
    try {
      setFavs(await api.favorites());
      setI(await api.inquiries());
      if (u.role === 'admin') { setU(await api.adminUsers()); setStats(await api.stats()); }
    } catch (e) { fail(e); }
  };
  const loadPublic = async () => {
    try {
      const [l, a] = await Promise.all([api.listings(), api.agents()]);
      setL(l); setAgents(a);
    } catch (e) { fail(e); }
  };
  const enter = async u => { setMe(u); await loadPrivate(u); await loadPublic(); };
  const replaceListing = l => setL(x => x.map(i => (i.id === l.id ? l : i)));

  useEffect(() => {
    setAuthLostHandler(() => { setMe(null); clearPrivate(); });
    (async () => {
      if (api.hasToken()) {
        try { const u = await api.me(); setMe(u); await loadPrivate(u); } catch (e) { api.logout(); }
      }
      await loadPublic();
      setReady(true);
    })();
  }, []);

  const dark = theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches);

  const value = {
    L, U, I, agents, stats, favs, me, dark, msg, toast,
    toggleTheme: () => setTheme(dark ? 'light' : 'dark'),

    async toggleFav(id) {
      if (!me) { toast('Favori eklemek için giriş yapın'); return; }
      try {
        const r = await api.toggleFav(id);
        setFavs(f => (r.is_favorite ? [...f, id] : f.filter(x => x !== id)));
      } catch (e) { fail(e); }
    },
    async addListing(l) {
      try { await api.addListing(l); setL(await api.listings()); toast('İlan eklendi'); return true; }
      catch (e) { fail(e); return false; }
    },
    async deleteListing(id) {
      try { await api.deleteListing(id); setL(x => x.filter(l => l.id !== id)); toast('İlan silindi'); }
      catch (e) { fail(e); }
    },
    async setListingActive(id, is_active) {
      try { replaceListing(await api.patchListing(id, { is_active })); } catch (e) { fail(e); }
    },
    async uploadImage(id, file) {
      try { await api.uploadImage(id, file); replaceListing(await api.listing(id)); return true; }
      catch (e) { fail(e); return false; }
    },
    async deleteImage(id, imageId) {
      try { await api.deleteImage(id, imageId); replaceListing(await api.listing(id)); }
      catch (e) { fail(e); }
    },
    async addInquiry(q) {
      try { await api.sendInquiry(q); if (me) setI(await api.inquiries()); return true; }
      catch (e) { fail(e); return false; }
    },
    async markRead(id) {
      try { await api.markRead(id); setI(x => x.map(i => (i.id === id ? { ...i, is_read: true } : i))); }
      catch (e) { fail(e); }
    },
    async setRole(id, role) {
      try { await api.setRole(id, role); setU(await api.adminUsers()); } catch (e) { fail(e); }
    },
    async login(email, password) {
      try { await enter(await api.login(email.trim(), password)); return ''; }
      catch (e) { return e.status === 401 ? 'E-posta veya şifre hatalı' : e.message; }
    },
    async register(f) {
      if (!f.name || !f.email || f.pw.length < 8) return 'Tüm alanları doldurun (şifre en az 8 karakter)';
      try { await enter(await api.register(f)); return ''; } catch (e) { return e.message; }
    },
    logout() { api.logout(); setMe(null); clearPrivate(); loadPublic(); },
  };

  if (!ready) return <div className="empty" style={{ padding: 80 }}>Yükleniyor…</div>;
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
