<p align="center">
  <img src="docs/banner.svg" alt="Kökler Emlak" width="100%">
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white&style=for-the-badge">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white&style=for-the-badge">
  <img alt="Django" src="https://img.shields.io/badge/Django-REST-092e20?logo=django&logoColor=white&style=for-the-badge">
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql&logoColor=white&style=for-the-badge">
  <img alt="Lisans" src="https://img.shields.io/badge/Lisans-MIT-0f766e?style=for-the-badge">
</p>

<p align="center">
  <b>Konut, arsa ve işyeri ilanları için modern, rol tabanlı full stack emlak web sitesi.</b><br>
  React (Vite) · React Router · Django REST Framework · JWT · PostgreSQL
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
| 🔎 | **Gelişmiş ilan arama** | Satılık, Kiralık, Konut, Arsa, İşyeri kategorileri; şehir, fiyat, m², yatak odası filtreleri, sıralama ve "daha fazla göster" |
| 🖼️ | **İlan görselleri** | Danışman ve admin çoklu görsel yükler/siler; kartlarda kapak, detayda galeri |
| ❤️ | **Favoriler** | Hesaba bağlı favoriler, kullanıcı panelinde listeleme |
| 🧮 | **Kredi hesaplayıcı** | Peşinat, faiz ve vadeye göre anlık aylık taksit |
| 📨 | **Bilgi talep formu** | İlana özel talepler ilgili danışmana düşer, okundu işaretlenir |
| 🔐 | **JWT ile giriş** | Access/refresh token, otomatik yenileme, giriş sonrası istenen sayfaya dönüş |
| 👥 | **Rol tabanlı paneller** | Kullanıcı, Danışman ve Admin için ayrı paneller; yetkiler sunucuda zorunlu tutulur |
| 🏷️ | **İlan yönetimi** | İlan ekleme, silme, yayından kaldırma; admin için kullanıcı rolü yönetimi |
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
| Ana Sayfa | `/` |
| İlanlar | `/ilanlar` |
| Satılık / Kiralık / Konut / Arsa / İşyeri | `/ilanlar/satilik` `/ilanlar/kiralik` `/ilanlar/konut` `/ilanlar/arsa` `/ilanlar/isyeri` |
| İlan Detayı | `/ilan/:id` |
| Danışmanlarımız / Hakkımızda / Blog / İletişim | `/danismanlar` `/hakkimizda` `/blog` `/iletisim` |
| Giriş Yap / Kayıt Ol | `/giris` `/kayit` |
| Kullanıcı / Danışman / Admin Paneli | `/panel` `/danisman-paneli` `/admin-paneli` |

## 🔐 Roller

| Rol | Yapabilecekleri |
|---|---|
| 👤 **Kullanıcı** | Favoriler, gönderdiği taleplerin takibi |
| 🧑‍💼 **Danışman** | Kendi ilanlarını ekleme/silme/yayından kaldırma, görsel yönetimi, gelen talepleri görme |
| 🛡️ **Admin** | Tüm ilanlar ve talepler, kullanıcı rolü değiştirme, istatistikler |

### Demo hesaplar

`python manage.py seed` komutuyla oluşturulur. Şifre hepsi için `Demo1234!`.

| Rol | E-posta |
|---|---|
| Kullanıcı | `kullanici@demo.com` |
| Danışman | `danisman@demo.com` |
| Admin | `admin@demo.com` |

## 🚀 Kurulum

### Seçenek 1: Docker ile (en kolay)

```bash
git clone https://github.com/sancarhan/kokler-emlak.git
cd kokler-emlak
docker compose up --build
docker compose exec backend python manage.py seed
```

Site: <http://localhost:8080> · API: <http://localhost:8000/api/> · Yönetim sitesi: <http://localhost:8000/admin/>

### Seçenek 2: Yerelde geliştirme

**1) Arka yüz** (ilk terminal):

```bash
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed
python manage.py runserver
```

**2) Ön yüz** (ikinci terminal, proje kök dizininde):

```bash
npm install
npm run dev
```

Tarayıcıda <http://localhost:5173> adresini açın. Vite, `/api` ve `/media` isteklerini `localhost:8000` adresindeki Django sunucusuna yönlendirir. Arka yüz farklı bir adresteyse `VITE_PROXY_TARGET` (geliştirme) veya `VITE_API_URL` / `VITE_MEDIA_URL` (derleme) değişkenlerini ayarlayın.

Arka yüzde PostgreSQL kullanmak için `backend/.env.example` içindeki `POSTGRES_*` değişkenlerini tanımlayın; tanımlı değilse SQLite kullanılır.

## 🧪 Testler

```bash
# Arka yüz (29 test: kimlik doğrulama, roller, ilan sahipliği, filtreler, favoriler, talepler, görseller)
cd backend && python manage.py test

# Uçtan uca (jsdom ile arayüz, çalışan API'ye karşı gerçek istekler)
cd backend && AUTH_THROTTLE=100/min python manage.py runserver     # ayrı terminalde, seed yapılmış olmalı
npm run test:e2e
```

Uçtan uca test; giriş/kayıt, rol korumaları, favori, talep, ilan ekleme/silme, görsel yükleme, pasife alma, admin rol yönetimi ve token yenilemeyi kapsar. GitHub Actions iş akışı (`.github/workflows/ci.yml`) her push'ta arka yüz testlerini ve ön yüz derlemesini çalıştırır.

## 📁 Proje Yapısı

```text
kokler-emlak/
├── backend/                  # Django REST Framework API
│   ├── accounts/             # Kullanıcı, JWT, roller, admin uçları
│   ├── listings/             # İlanlar, favoriler, görseller
│   ├── inquiries/            # Bilgi talepleri
│   └── config/               # Ayarlar ve URL'ler
├── src/
│   ├── pages/                # Sayfalar (Home, Listings, Detail, panels...)
│   ├── components/           # Layout, Card, Guard, ListingManager...
│   ├── context/AppContext.jsx # Genel durum ve API eylemleri
│   ├── lib/                  # Sabitler, biçimleme, başlık kancası
│   ├── api.js                # API istemcisi (JWT, otomatik yenileme)
│   ├── App.jsx               # Rotalar
│   └── main.jsx
├── e2e/                      # Uçtan uca test
├── docs/                     # README görselleri
├── Dockerfile · nginx.conf   # Ön yüz imajı
├── docker-compose.yml        # PostgreSQL + API + ön yüz
└── .github/workflows/ci.yml
```

## 🧩 Mimari

```mermaid
flowchart LR
  UI[React + React Router] -->|fetch /api + JWT| API[Django REST API]
  UI -->|/media| API
  API --> DB[(PostgreSQL)]
  API --> FS[(Görsel dosyaları)]
```

Yetki kontrolleri sunucuda yapılır; ön yüzdeki rol kontrolleri yalnızca arayüzü yönlendirir. Ayrıntılı uç nokta listesi için [backend/README.md](backend/README.md) dosyasına bakın.

> ⚠️ JWT token'ları `localStorage`'da tutulur; XSS risklerine karşı dikkatli olun. Daha sıkı güvenlik için üretimde httpOnly çerez tabanlı oturum tercih edilebilir.

### Üretime alırken

- `DJANGO_DEBUG=0`, güçlü bir `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS` ve `CORS_ALLOWED_ORIGINS` ayarlayın.
- Sunucuyu `runserver` yerine `gunicorn` ile çalıştırın, `collectstatic` çalıştırın ve `/media/` klasörünü nginx ile servis edin.
- HTTPS kullanın.

## 🛣️ Yol Haritası

- [x] Çok sayfalı arayüz ve temiz adresler (React Router)
- [x] Kullanıcı, danışman ve admin panelleri
- [x] Django REST Framework arka yüzü (JWT, rol bazlı yetki)
- [x] PostgreSQL desteği ve Docker Compose
- [x] İlan görseli yükleme ve galeri
- [x] Gelişmiş filtreler ve "daha fazla göster"
- [x] Arka yüz testleri, uçtan uca test ve CI
- [ ] Harita entegrasyonu (konum seçme ve haritada gösterme)
- [ ] E-posta bildirimleri (yeni talep geldiğinde)
- [ ] Üretim dağıtımı (gunicorn, HTTPS, statik/medya servisi)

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
