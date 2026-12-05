import useTitle from '../lib/useTitle.js';

export default function About() {
  useTitle('Hakkımızda');
  return (
    <main className="wrap sec narrow" style={{ maxWidth: 720 }}>
      <h1>Hakkımızda</h1>
      <p className="sub">Kökler Emlak, güvenilir ve şeffaf gayrimenkul deneyimi sunmak için kuruldu.</p>
      <div className="kpi"><div><b>12+</b>yıllık deneyim</div><div><b>850</b>mutlu müşteri</div><div><b>4</b>şehirde ofis</div></div>
      <p>Konut, arsa ve ticari mülk alım, satım ve kiralama süreçlerinde yanınızdayız. Her ilan danışmanlarımızca doğrulanır; kredi ve vergi süreçlerinde rehberlik sağlarız.</p>
    </main>
  );
}
