export const fmt = n => Number(n).toLocaleString('tr-TR');

export const gradient = h => ({
  background: `linear-gradient(140deg,hsl(${h} 55% 38%),hsl(${(h + 40) % 360} 60% 24%))`,
});

// Yüklenen görseller API sunucusundan gelir; farklı alan adında ise VITE_MEDIA_URL ayarlayın.
export const mediaUrl = p => (/^https?:/.test(p) ? p : (import.meta.env.VITE_MEDIA_URL || '') + p);
