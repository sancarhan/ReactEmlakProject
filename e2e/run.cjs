// Uçtan uca test: arayüz (jsdom) çalışan Django API'ye karşı gerçek istekler yapar.
// Önkoşul: backend çalışıyor ve `python manage.py seed` çalıştırılmış olmalı.
//   AUTH_THROTTLE=100/min python manage.py runserver     (giriş hız sınırı için)
//   E2E_API=http://localhost:8000/api npm run test:e2e
const path = require('path');
const os = require('os');
const esbuild = require('esbuild');
const { JSDOM } = require('jsdom');

const API = process.env.E2E_API || 'http://localhost:8000/api';
const bundle = path.join(os.tmpdir(), 'kokler-e2e-bundle.cjs');
esbuild.buildSync({
  entryPoints: [path.join(__dirname, 'entry.jsx')], bundle: true, platform: 'node', format: 'cjs',
  jsx: 'automatic', outfile: bundle, logLevel: 'error',
  define: { 'import.meta.env.VITE_API_URL': JSON.stringify(API), 'import.meta.env.VITE_MEDIA_URL': '""' },
});

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'http://localhost/', pretendToBeVisual: true });
const w = dom.window;
Object.assign(globalThis, { window: w, document: w.document, localStorage: w.localStorage });
Object.defineProperty(globalThis, 'location', { get: () => w.location });
globalThis.addEventListener = w.addEventListener.bind(w);
globalThis.removeEventListener = w.removeEventListener.bind(w);
globalThis.scrollTo = w.scrollTo = () => {};
globalThis.matchMedia = w.matchMedia = () => ({ matches: false });
globalThis.confirm = w.confirm = () => true;
for (const k of ['HTMLElement', 'HTMLInputElement', 'HTMLSelectElement', 'HTMLTextAreaElement', 'Event', 'MouseEvent', 'Node']) globalThis[k] = w[k];
globalThis.IS_REACT_ACT_ENVIRONMENT = false;

const { mount, api } = require(bundle);
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const text = () => document.body.textContent;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const ok = m => console.log('✓', m);
const h1 = () => ($('h1') || {}).textContent;
const path_ = () => w.location.pathname;
const btn = t => $$('button').find(b => b.textContent.trim() === t);
const ph = p => $(`[placeholder="${p}"]`);
const click = el => el.dispatchEvent(new w.MouseEvent('click', { bubbles: true }));
const setVal = (el, v) => {
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set.call(el, v);
  el.dispatchEvent(new w.Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
};
const goto = p => { w.history.pushState({}, '', p); w.dispatchEvent(new w.PopStateEvent('popstate', { state: {} })); };
async function until(fn, msg, t = 8000) {
  const s = Date.now();
  while (Date.now() - s < t) { try { if (fn()) return; } catch (e) {} await sleep(40); }
  throw new Error(`ZAMAN AŞIMI: ${msg}\nAdres: ${path_()}\nSayfa: ${text().slice(0, 500)}`);
}
async function loginUI(email, pw) {
  await until(() => ph('E-posta'), 'giriş formu');
  setVal(ph('E-posta'), email); setVal(ph('Şifre'), pw); click(btn('Giriş yap'));
}
async function logout() {
  click(btn('Çıkış'));
  await until(() => $$('a').some(a => a.textContent === 'Giriş Yap'), 'çıkış');
}
const rowOf = title => $$('tr').find(r => r.textContent.includes(title));
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAFElEQVR4nGOU66lgwAaYsIoOWgkA5voBMouAs/kAAAAASUVORK5CYII=', 'base64');

(async () => {
  const pub = await fetch(`${API}/listings/?search=${encodeURIComponent('Deniz Manzaralı')}`).then(r => r.json());
  if (!pub.results.length) throw new Error('Demo veri yok: backend klasöründe `python manage.py seed` çalıştırın.');
  const target = pub.results[0];

  mount($('#root'));
  await until(() => text().includes('Öne çıkan ilanlar') && $$('.card').length === 6, 'ana sayfa ilanları');
  ok('Ana sayfa ilanları API\'den geldi');

  goto('/danismanlar');
  await until(() => text().includes('Elif Kaya') && text().includes('5 aktif ilan'), 'danışmanlar');
  ok('Danışmanlar sayfası çalışıyor');

  goto('/ilanlar/kiralik');
  await until(() => h1() === 'İlanlar · Kiralık' && $$('.card').length > 0, 'kiralık sayfası');
  if (!$$('.card .tag').every(t => t.textContent.startsWith('Kiralık'))) throw new Error('Kiralık filtresi yanlış');
  ok('Temiz adres /ilanlar/kiralik yalnızca kiralık ilanları gösteriyor');
  goto('/ilanlar/yok');
  await until(() => text().includes('Sayfa bulunamadı'), '404');
  ok('Bilinmeyen adres 404 gösteriyor');

  // ---- kullanıcı akışı ----
  goto('/giris');
  await loginUI('kullanici@demo.com', 'yanlis');
  await until(() => text().includes('E-posta veya şifre hatalı'), 'hatalı giriş');
  ok('Yanlış şifre reddedildi');
  setVal(ph('Şifre'), 'Demo1234!'); click(btn('Giriş yap'));
  await until(() => path_() === '/panel' && h1() === 'Kullanıcı Paneli', 'kullanıcı paneli');
  ok('Kullanıcı girişi → /panel');

  goto('/ilan/' + target.id);
  await until(() => h1() === target.title, 'ilan detayı');
  if ($('.sheet .fav').getAttribute('aria-pressed') !== 'true') click($('.sheet .fav'));
  await until(() => $('.sheet .fav').getAttribute('aria-pressed') === 'true', 'favori');
  goto('/panel');
  await until(() => $$('.card h3').some(h => h.textContent.includes(target.title)), 'panelde favori');
  ok('Favori eklendi ve panelde göründü');

  const note = 'E2E talep ' + Date.now();
  goto('/ilan/' + target.id);
  await until(() => h1() === target.title, 'detay 2');
  setVal(ph('Telefon'), '0555 000 00 00'); setVal(ph('Mesajınız'), note); click(btn('Bilgi talep et'));
  await until(() => text().includes('Talebiniz alındı'), 'talep gönderimi');
  goto('/panel');
  await until(() => $$('td').some(t => t.textContent === note), 'taleplerim');
  ok('Bilgi talebi gönderildi ve Taleplerim\'de göründü');

  goto('/admin-paneli');
  await until(() => text().includes('erişim yetkiniz yok'), 'yetki koruması');
  ok('Kullanıcı admin paneline giremedi');
  await logout();

  // ---- admin akışı (giriş sonrası istenen sayfaya dönüş) ----
  goto('/admin-paneli');
  await until(() => path_() === '/giris', 'girişe yönlendirme');
  ok('Girişsiz /admin-paneli → /giris yönlendirmesi');
  await loginUI('admin@demo.com', 'Demo1234!');
  await until(() => path_() === '/admin-paneli' && h1() === 'Admin Paneli', 'admin paneli');
  ok('Girişten sonra istenen sayfaya (/admin-paneli) dönüldü');
  await until(() => $$('td').some(t => t.textContent === 'kullanici@demo.com'), 'kullanıcı tablosu');
  const roleOf = () => rowOf('kullanici@demo.com').querySelector('select');
  setVal(roleOf(), 'agent');
  await until(() => roleOf().value === 'agent', 'rol değişimi');
  const ag = await fetch(`${API}/agents/`).then(r => r.json());
  if (!ag.some(a => a.name === 'Ayşe Yılmaz')) throw new Error('rol sunucuda değişmedi');
  setVal(roleOf(), 'user');
  await until(() => roleOf().value === 'user', 'rol geri alma');
  ok('Admin kullanıcı rolünü değiştirdi ve geri aldı (sunucuda doğrulandı)');
  await logout();

  // ---- danışman akışı ----
  goto('/giris');
  await loginUI('danisman@demo.com', 'Demo1234!');
  await until(() => path_() === '/danisman-paneli' && h1() === 'Danışman Paneli', 'danışman paneli');
  ok('Danışman girişi → /danisman-paneli');
  await until(() => $$('td').some(t => t.textContent === note), 'gelen talep');
  ok('Danışman kendi ilanına gelen talebi gördü');
  const read = $$('tr').find(r => r.textContent.includes(note)).querySelector('button');
  click(read);
  await until(() => $$('tr').find(r => r.textContent.includes(note)).textContent.includes('Okundu') && !$$('tr').find(r => r.textContent.includes(note)).querySelector('button'), 'okundu');
  ok('Talep okundu işaretlendi');

  const TITLE = 'E2E Test Dairesi';
  setVal(ph('Başlık'), TITLE); setVal(ph('İlçe'), 'Merkez'); setVal(ph('Fiyat ₺'), '1234567'); setVal(ph('m²'), '88');
  click(btn('Kaydet'));
  await until(() => rowOf(TITLE), 'yeni ilan');
  ok('Danışman yeni ilan ekledi');

  click(rowOf(TITLE).querySelector('button')); // Görseller
  await until(() => $('input[type=file]'), 'görsel yöneticisi');
  const input = $('input[type=file]');
  Object.defineProperty(input, 'files', { value: [new File([PNG], 'e2e.png', { type: 'image/png' })], configurable: true });
  input.dispatchEvent(new w.Event('change', { bubbles: true }));
  await until(() => $('.thumb img') && $('.thumb img').getAttribute('src').includes('/media/'), 'görsel yükleme');
  ok('İlana görsel yüklendi');
  const id = rowOf(TITLE).querySelector('a').getAttribute('href').split('/').pop();

  goto('/ilanlar');
  await until(() => $$('.pic').some(p => (p.getAttribute('style') || '').includes('/media/')), 'kartta görsel');
  ok('İlan kartında yüklenen görsel görünüyor');
  goto('/ilan/' + id);
  await until(() => h1() === TITLE && ($('.pic').getAttribute('style') || '').includes('/media/'), 'detayda görsel');
  ok('İlan detayında görsel görünüyor');

  goto('/danisman-paneli');
  await until(() => rowOf(TITLE), 'panele dönüş');
  click(rowOf(TITLE).querySelector('button'));
  await until(() => $('.thumb button'), 'görsel silme düğmesi');
  click($('.thumb button'));
  await until(() => !$('.thumb'), 'görsel silme');
  ok('Görsel silindi');

  const pasif = () => $$('button').find(b => b.textContent.trim() === 'Pasife al' && rowOf(TITLE).contains(b));
  click(pasif());
  await until(() => rowOf(TITLE).textContent.includes('Pasif') && rowOf(TITLE).textContent.includes('Yayınla'), 'pasife alma');
  const hidden = await fetch(`${API}/listings/?search=${encodeURIComponent(TITLE)}`).then(r => r.json());
  if (hidden.count !== 0) throw new Error('Pasif ilan herkese açık listede görünüyor');
  ok('İlan pasife alındı ve herkese açık listeden kalktı');

  click($$('button').find(b => b.textContent.trim() === 'Sil' && rowOf(TITLE).contains(b)));
  await until(() => !rowOf(TITLE), 'ilan silme');
  ok('Danışman ilanı sildi');

  const bad = JSON.parse(localStorage.getItem('ke_tokens'));
  localStorage.setItem('ke_tokens', JSON.stringify({ ...bad, access: 'bozuk.token.degeri' }));
  if (!Array.isArray(await api.inquiries())) throw new Error('refresh başarısız');
  ok('Bozuk/süresi dolmuş access token otomatik yenilendi');
  await logout();

  // ---- kayıt akışı ----
  goto('/kayit');
  await until(() => ph('Ad Soyad'), 'kayıt formu');
  setVal(ph('Ad Soyad'), 'E2E Kullanıcı'); setVal(ph('E-posta'), `e2e${Date.now()}@test.com`); setVal(ph('Şifre'), 'E2eSifre-2026!');
  click(btn('Hesap oluştur'));
  await until(() => path_() === '/panel' && h1() === 'Kullanıcı Paneli', 'kayıt sonrası panel');
  ok('Kayıt olunca otomatik giriş yapıldı → /panel');

  console.log('\nTÜM UÇTAN UCA ADIMLAR GEÇTİ');
  process.exit(0);
})().catch(e => { console.error('\n✗ HATA:', e.message); process.exit(1); });
