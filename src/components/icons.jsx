export const House = () => (
  <svg viewBox="0 0 200 90" fill="none" aria-hidden="true">
    <path d="M10 90V50l40-24 40 24v40M90 90V36l45-26 55 30v50" stroke="#fff" strokeOpacity=".55" strokeWidth="2.5" />
    <rect x="40" y="62" width="14" height="28" fill="#fff" fillOpacity=".35" />
    <rect x="120" y="44" width="16" height="16" fill="#fff" fillOpacity=".35" />
    <rect x="150" y="44" width="16" height="16" fill="#fff" fillOpacity=".35" />
  </svg>
);

export const Heart = ({ on }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill={on ? '#e11d48' : 'none'} stroke={on ? '#e11d48' : 'currentColor'} strokeWidth="2" aria-hidden="true">
    <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" />
  </svg>
);

export const Logo = () => (
  <i>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" aria-hidden="true">
      <path d="M3 11l9-7 9 7v9H3z" />
    </svg>
  </i>
);
