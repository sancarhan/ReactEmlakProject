<p align="center">
  <img src="docs/banner.svg" alt="Kökler Emlak" width="100%">
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white&style=for-the-badge">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white&style=for-the-badge">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ES2022-f7df1e?logo=javascript&logoColor=black&style=for-the-badge">
  <img alt="Lisans" src="https://img.shields.io/badge/Lisans-MIT-0f766e?style=for-the-badge">
  <img alt="Durum" src="https://img.shields.io/badge/Durum-Demo-f59e0b?style=for-the-badge">
</p>

<p align="center">
  <b>Konut, arsa ve işyeri ilanları için modern, çok sayfalı ve rol tabanlı emlak web sitesi.</b>
</p>

---

## 📸 Önizleme

<p align="center">
  <img src="docs/preview.svg" alt="Kökler Emlak arayüz önizlemesi" width="100%">
</p>

> Gerçek ekran görüntülerini `docs/screenshots/` klasörüne ekleyip bu bölümü güncelleyebilirsiniz.

## ✨ Özellikler

| | Özellik | Açıklama |
|---|---|---|
| 🔎 | **Gelişmiş ilan arama** | Satılık, Kiralık, Konut, Arsa ve İşyeri kategorileri; şehir, fiyat ve sıralama filtreleri |
| ❤️ | **Favoriler** | Tek tıkla favoriye ekleme, kullanıcı panelinde listeleme |
| 🧮 | **Kredi hesaplayıcı** | Peşinat, faiz ve vadeye göre anlık aylık taksit |
| 📨 | **Bilgi talep formu** | İlana özel talepler ilgili danışmana düşer |
| 👥 | **Rol tabanlı paneller** | Kullanıcı, Danışman ve Admin için ayrı paneller ve erişim kontrolü |
| 🏷️ | **İlan yönetimi** | Danışman ilan ekler/siler, admin tüm ilanları ve kullanıcı rollerini yönetir |
| 🌗 | **Açık / koyu tema** | Sistem temasını algılar, elle de değiştirilebilir |
| 📱 | **Duyarlı tasarım** | Mobil, tablet ve masaüstü uyumlu |

## 🗺️ Site Haritası

```mermaid
flowchart LR
  A[Ana Sayfa] --> B[İlanlar]
  B --> B1[Satılık]
  B --> B2[Kiralık]
  B --> B3[Konut]
  B --> B4[Arsa]
  B --> B5[İşyeri]
  B --> C[İlan Detayı]
  A --> D[Danışmanlarımız]
  A --> E[Hakkımızda]
  A --> F[Blog]
  A --> G[İletişim]
  A --> H[Giriş Yap]
  A --> I[Kayıt Ol]
  H --> P1[Kullanıcı Paneli]
  H --> P2[Danışman Paneli]
  H --> P3[Admin Paneli]
```

| Sayfa | Adres |
|---|---|
| Ana Sayfa | `#` |
| İlanlar / Satılık / Kiralık / Konut / Arsa / İşyeri | `#ilanlar` `#satilik` `#kiralik` `#konut` `#arsa` `#isyeri` |
| İlan Detayı | `#ilan-1` |
| Danışmanlarımız / Hakkımızda / Blog / İletişim | `#danismanlar` `#hakkimizda` `#blog` `#iletisim` |
| Giriş Yap / Kayıt Ol | `#giris` `#kayit` |
| Paneller | `#panel` `#danisman-paneli` `#admin-paneli` |

## 🔐 Roller

| Rol | Yapabilecekleri |
|---|---|
| 👤 **Kullanıcı** | Favoriler, gönderdiği taleplerin takibi |
| 🧑‍💼 **Danışman** | Kendi ilanlarını ekleme/silme, gelen talepleri görme |
| 🛡️ **Admin** | Tüm ilanlar ve talepler, kullanıcı rolü değiştirme, istatistikler |

### Demo hesaplar

Şifre hepsi için `1234`.

| Rol | E-posta |
|---|---|
| Kullanıcı | `kullanici@demo.com` |
| Danışman | `danisman@demo.com` |
| Admin | `admin@demo.com` |

## 🚀 Kurulum

```bash
git clone https://github.com/sancarhan/kokler-emlak.git
cd kokler-emlak
npm install
npm run dev
```

Tarayıcıda <http://localhost:5173> adresini açın.

Üretim derlemesi için:

```bash
npm run build
npm run preview
```

## 📁 Proje Yapısı

```text
kokler-emlak/
├── docs/
│   ├── banner.svg
│   └── preview.svg
├── src/
│   ├── App.jsx        # Sayfalar, bileşenler ve sahte API katmanı
│   ├── main.jsx       # Giriş noktası
│   └── index.css      # Tema değişkenleri ve stiller
├── index.html
├── package.json
└── vite.config.js
```

## 🧩 Mimari

Veriler şimdilik tarayıcıda (`localStorage`) tutulur. `App.jsx` içindeki sahte API fonksiyonları (`login`, `register`, `addL`, `delL`, `addInq`, `setRole`) gerçek bir arka yüze kolayca bağlanabilecek şekilde ayrılmıştır.

```mermaid
flowchart LR
  UI[React arayüzü] -->|şimdi| LS[(localStorage)]
  UI -.->|hedef: fetch /api| API[Django REST API]
  API --> DB[(PostgreSQL)]
```

> ⚠️ Şifreler demo amacıyla düz metin saklanır. Gerçek projede mutlaka sunucu tarafında hashlenmeli ve JWT gibi güvenli bir oturum yöntemi kullanılmalıdır.

## 🛣️ Yol Haritası

- [x] Çok sayfalı arayüz ve hash tabanlı yönlendirme
- [x] Kullanıcı, danışman ve admin panelleri
- [x] Kredi hesaplayıcı ve favoriler
- [x] Açık / koyu tema
- [ ] React Router ile temiz adresler (`/ilanlar/satilik`)
- [ ] Django REST Framework arka yüzü (JWT, rol bazlı yetki)
- [ ] PostgreSQL veritabanı
- [ ] İlan görseli yükleme
- [ ] Harita entegrasyonu
- [ ] Sayfalama ve gelişmiş filtreler
- [ ] Birim ve uçtan uca testler

## 🤝 Katkı

1. Projeyi fork'layın
2. Yeni bir dal açın: `git checkout -b ozellik/yeni-ozellik`
3. Değişikliklerinizi commit'leyin: `git commit -m "Yeni özellik ekle"`
4. Dalı gönderin: `git push origin ozellik/yeni-ozellik`
5. Pull Request açın

## 📄 Lisans

Bu proje [MIT](LICENSE) lisansı ile paylaşılmıştır.

## 👨‍💻 Geliştirici

**Oğuzhan Sancar** · Yazılım Geliştirici · Manisa

[![GitHub](https://img.shields.io/badge/GitHub-sancarhan-181717?logo=github&logoColor=white&style=for-the-badge)](https://github.com/sancarhan)