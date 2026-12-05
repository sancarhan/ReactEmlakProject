import { Link } from 'react-router-dom';
import useTitle from '../lib/useTitle.js';

export default function NotFound() {
  useTitle('Sayfa bulunamadı');
  return <main className="wrap sec"><h2>Sayfa bulunamadı</h2><Link to="/">Ana sayfaya dön</Link></main>;
}
