import { useEffect } from 'react';

export default function useTitle(title) {
  useEffect(() => { document.title = title ? `${title} · Kökler Emlak` : 'Kökler Emlak'; }, [title]);
}
