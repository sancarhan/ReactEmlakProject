export const SUB = [
  ['satilik', 'Satılık'], ['kiralik', 'Kiralık'], ['konut', 'Konut'], ['arsa', 'Arsa'], ['isyeri', 'İşyeri'],
];
export const TYPES = { Konut: ['Daire', 'Villa', 'Müstakil'], Arsa: ['Arsa'], İşyeri: ['Dükkan', 'Ofis'] };
export const ROLE_HOME = { admin: '/admin-paneli', agent: '/danisman-paneli', user: '/panel' };
export const ROLE_LABEL = { admin: 'Admin Paneli', agent: 'Danışman Paneli', user: 'Kullanıcı Paneli' };
export const FILTERS = {
  satilik: l => l.mode === 'Satılık',
  kiralik: l => l.mode === 'Kiralık',
  konut: l => l.cat === 'Konut',
  arsa: l => l.cat === 'Arsa',
  isyeri: l => l.cat === 'İşyeri',
};
export const POSTS = [
  { id: 1, t: 'İlk evini alacaklar için 5 kontrol maddesi', d: '12 Kas 2026', x: 'Tapu durumu, iskan belgesi, aidat, deprem yönetmeliğine uygunluk ve ulaşım. Bu beş başlığı kontrol etmeden teklif vermeyin; küçük bir ön araştırma büyük masrafları önler.' },
  { id: 2, t: 'Kira artış oranı nasıl hesaplanır?', d: '3 Kas 2026', x: 'Yıllık artış, yasal sınırlar içinde kalarak sözleşmedeki hükme göre belirlenir. Sözleşmenizi imzalamadan önce artış maddesini mutlaka okuyun.' },
  { id: 3, t: 'Arsa yatırımında imar durumu neden her şeydir?', d: '20 Eki 2026', x: 'İmar planı değeri belirler. Yatırım yapmadan önce belediyeden güncel imar durumu belgesi alın ve çevresel gelişim planlarını inceleyin.' },
];
