// Django REST API istemcisi: JWT saklama, otomatik yenileme ve veri dönüştürme.
const BASE = import.meta.env.VITE_API_URL || '/api';
const KEY = 'ke_tokens';

const tokens = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } },
  set(t) { try { t ? localStorage.setItem(KEY, JSON.stringify(t)) : localStorage.removeItem(KEY); } catch (e) {} },
};

let authLost = () => {};
export const setAuthLostHandler = fn => { authLost = fn; };

export class ApiError extends Error {
  constructor(status, data) { super(errorText(data)); this.status = status; this.data = data; }
}

function errorText(data) {
  if (!data) return 'Sunucuya ulaşılamadı.';
  if (typeof data === 'string') return data;
  if (data.detail) return String(data.detail);
  const k = Object.keys(data)[0];
  const v = Array.isArray(data[k]) ? data[k][0] : data[k];
  const t = typeof v === 'object' ? JSON.stringify(v) : String(v);
  return k === 'non_field_errors' ? t : `${k}: ${t}`;
}

let refreshing = null;
function refresh() {
  const t = tokens.get();
  if (!t || !t.refresh) return Promise.resolve(false);
  if (!refreshing) {
    refreshing = fetch(BASE + '/auth/refresh/', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh: t.refresh }),
    }).then(async r => {
      if (!r.ok) { tokens.set(null); authLost(); return false; }
      const d = await r.json();
      tokens.set({ access: d.access, refresh: d.refresh || t.refresh });
      return true;
    }).catch(() => false).finally(() => { refreshing = null; });
  }
  return refreshing;
}

async function request(path, { method = 'GET', body, auth = true, retry = true } = {}) {
  const t = tokens.get();
  const headers = {};
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
  if (body !== undefined && !isForm) headers['Content-Type'] = 'application/json';
  if (auth && t && t.access) headers.Authorization = 'Bearer ' + t.access;
  let r;
  try {
    r = await fetch(BASE + path, { method, headers, body: body === undefined ? undefined : isForm ? body : JSON.stringify(body) });
  } catch (e) { throw new ApiError(0, null); }
  if (r.status === 401 && auth && retry && t) {
    // access token süresi dolmuş olabilir: yenile, olmazsa anonim dene
    const ok = await refresh();
    return request(path, { method, body, auth: ok, retry: false });
  }
  const data = r.status === 204 ? null : await r.json().catch(() => null);
  if (!r.ok) throw new ApiError(r.status, data);
  return data;
}

const list = async path => {
  const d = await request(path + (path.includes('?') ? '&' : '?') + 'page_size=100');
  return d.results || d;
};
const normL = l => ({ ...l, feat: l.features || [], images: l.images || [], agentInfo: l.agent, agent: l.agent ? l.agent.id : null });
const normI = i => ({ ...i, msg: i.message, at: i.created_at });
const saveTokens = d => tokens.set({ access: d.access, refresh: d.refresh });

export const api = {
  hasToken: () => !!tokens.get(),
  logout: () => tokens.set(null),
  async login(email, password) {
    const d = await request('/auth/login/', { method: 'POST', body: { email, password }, auth: false });
    saveTokens(d); return d.user;
  },
  async register(f) {
    const d = await request('/auth/register/', { method: 'POST', body: { name: f.name, email: f.email, password: f.pw, role: f.role }, auth: false });
    saveTokens(d); return d.user;
  },
  me: () => request('/auth/me/'),
  agents: () => request('/agents/', { auth: false }),
  async listings() { return (await list('/listings/')).map(normL); },
  async listing(id) { return normL(await request(`/listings/${id}/`)); },
  async patchListing(id, patch) { return normL(await request(`/listings/${id}/`, { method: 'PATCH', body: patch })); },
  uploadImage(id, file) { const fd = new FormData(); fd.append('image', file); return request(`/listings/${id}/images/`, { method: 'POST', body: fd }); },
  deleteImage: (id, imageId) => request(`/listings/${id}/images/${imageId}/`, { method: 'DELETE' }),
  addListing(l) { const { feat, ...rest } = l; return request('/listings/', { method: 'POST', body: { ...rest, features: feat || [] } }); },
  deleteListing: id => request(`/listings/${id}/`, { method: 'DELETE' }),
  async favorites() { return (await request('/favorites/')).map(l => l.id); },
  toggleFav: id => request(`/listings/${id}/favorite/`, { method: 'POST' }),
  async inquiries() { return (await list('/inquiries/')).map(normI); },
  sendInquiry: q => request('/inquiries/', { method: 'POST', body: { listing: q.listing || null, name: q.name, phone: q.phone, email: q.email || '', message: q.msg || '' } }),
  markRead: id => request(`/inquiries/${id}/read/`, { method: 'POST' }),
  adminUsers: () => list('/admin/users/'),
  stats: () => request('/admin/stats/'),
  setRole: (id, role) => request(`/admin/users/${id}/`, { method: 'PATCH', body: { role } }),
};
