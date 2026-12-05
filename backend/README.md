# Kökler Emlak — Arka Yüz (Django REST Framework)

JWT kimlik doğrulama, rol tabanlı yetkilendirme (Kullanıcı / Danışman / Admin) ve PostgreSQL destekli REST API.

## Kurulum

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed            # demo kullanıcı ve ilanlar
python manage.py runserver
```

Yüklenen görseller `MEDIA_ROOT` (varsayılan `backend/media`) altında saklanır ve geliştirmede `/media/` adresinden sunulur. Üretimde bu klasörü nginx gibi bir sunucuyla servis edin.

API: <http://localhost:8000/api/> · Yönetim sitesi: <http://localhost:8000/admin/>

`POSTGRES_DB` ortam değişkeni tanımlı değilse SQLite kullanılır. PostgreSQL için `.env.example` içindeki değişkenleri (`POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_HOST`, `POSTGRES_PORT`) ortam değişkeni olarak tanımlamanız yeterlidir. `.env` dosyasını otomatik okumak için `python-dotenv` ekleyebilirsiniz.

### Docker ile (PostgreSQL dahil)

Proje kök dizininde:

```bash
docker compose up --build
docker compose exec backend python manage.py seed
```

## Demo hesaplar

`python manage.py seed` komutu şifreyi `SEED_PASSWORD` değişkeninden alır (varsayılan `Demo1234!`). Yalnızca geliştirme içindir.

| Rol | E-posta |
|---|---|
| Admin | `admin@demo.com` |
| Danışman | `danisman@demo.com`, `murat@demo.com` |
| Kullanıcı | `kullanici@demo.com` |

## Uç noktalar

| Yöntem | Adres | Yetki | Açıklama |
|---|---|---|---|
| POST | `/api/auth/register/` | Herkes | Kayıt (rol: `user` veya `agent`), token döner |
| POST | `/api/auth/login/` | Herkes | `email` + `password` → `access`, `refresh`, `user` |
| POST | `/api/auth/refresh/` | Herkes | Yeni access token |
| GET/PATCH | `/api/auth/me/` | Giriş yapmış | Profil (rol değiştirilemez) |
| GET | `/api/agents/` | Herkes | Danışman listesi (e-posta gizli) |
| GET | `/api/listings/` | Herkes | Filtre: `mode`, `cat`, `type`, `city`, `min_price`, `max_price`, `min_m2`, `min_beds`, `agent`, `search`, `ordering`, `mine=1`, `page`, `page_size` (en fazla 100) |
| POST | `/api/listings/` | Danışman, Admin | İlan oluştur |
| GET | `/api/listings/{id}/` | Herkes | İlan detayı |
| PATCH/DELETE | `/api/listings/{id}/` | İlan sahibi, Admin | Güncelle / sil |
| POST | `/api/listings/{id}/favorite/` | Giriş yapmış | Favori aç/kapat |
| POST | `/api/listings/{id}/images/` | İlan sahibi, Admin | Görsel yükle (`multipart`, alan: `image`; JPEG/PNG/WEBP, en fazla 5 MB, ilan başına 8) |
| DELETE | `/api/listings/{id}/images/{image_id}/` | İlan sahibi, Admin | Görseli sil |
| GET | `/api/favorites/` | Giriş yapmış | Favorilerim |
| POST | `/api/inquiries/` | Herkes | Bilgi talebi / iletişim mesajı (hız sınırlı) |
| GET | `/api/inquiries/` | Giriş yapmış | Kullanıcı: kendi, Danışman: ilanlarına gelen, Admin: hepsi |
| POST | `/api/inquiries/{id}/read/` | Danışman, Admin | Okundu işaretle |
| DELETE | `/api/inquiries/{id}/` | Admin | Sil |
| GET | `/api/admin/stats/` | Admin | İstatistikler |
| GET/PATCH | `/api/admin/users/` | Admin | Kullanıcı listesi, rol değiştirme |

İstek örneği:

```bash
curl -X POST localhost:8000/api/auth/login/ -H "Content-Type: application/json" \
     -d '{"email":"danisman@demo.com","password":"Demo1234!"}'

curl "localhost:8000/api/listings/?mine=1" -H "Authorization: Bearer <access>"
```

## Güvenlik notları

- Şifreler Django ile hashlenerek saklanır; kayıtta şifre doğrulayıcıları çalışır.
- Kayıtla `admin` rolü alınamaz; rol değişikliği yalnızca admin tarafından, `user` ↔ `agent` arasında yapılır.
- Danışman başkasının ilanını düzenleyemez, ilan sahibi sunucuda belirlenir.
- Yüklenen dosyalar Pillow ile gerçekten görsel mi ve izinli biçimde mi diye doğrulanır; dosya adı sunucuda rastgele üretilir. İlan veya görsel silinince dosya da silinir.
- Giriş, kayıt ve bilgi talebi uçlarında hız sınırı vardır (`AUTH_THROTTLE`, `INQUIRY_THROTTLE`).
- `DJANGO_DEBUG=0` iken `DJANGO_SECRET_KEY` tanımlanmadan uygulama açılmaz.
- Üretimde HTTPS, `DJANGO_ALLOWED_HOSTS` ve `CORS_ALLOWED_ORIGINS` değerlerini kendi alan adınıza göre ayarlayın.

## Testler

```bash
python manage.py test
```

Kimlik doğrulama, rol yetkileri, ilan sahipliği, filtreler, favoriler ve bilgi talepleri ve görsel yükleme için 29 test içerir.
