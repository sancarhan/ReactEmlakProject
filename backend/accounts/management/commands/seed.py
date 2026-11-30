import os

from django.core.management.base import BaseCommand

from accounts.models import User
from listings.models import Listing

LISTINGS = [
    ("Deniz Manzaralı Lüks Daire", "İzmir", "Karşıyaka", "Konut", "Daire", "Satılık", 6850000, 145, 3, 2, "elif", ["Deniz manzarası", "Otopark", "Güvenlik"]),
    ("Bahçeli Müstakil Ev", "Manisa", "Yunusemre", "Konut", "Müstakil", "Satılık", 4200000, 210, 4, 2, "elif", ["Bahçe", "Şömine", "Garaj"]),
    ("Merkezi Konumda 2+1", "Manisa", "Şehzadeler", "Konut", "Daire", "Kiralık", 18000, 95, 2, 1, "murat", ["Eşyalı", "Asansör"]),
    ("Boğaz Hattı Rezidans", "İstanbul", "Beşiktaş", "Konut", "Daire", "Satılık", 21500000, 180, 3, 3, "murat", ["Havuz", "Spor salonu", "Concierge"]),
    ("Havuzlu Modern Villa", "Antalya", "Kaş", "Konut", "Villa", "Satılık", 14900000, 320, 5, 4, "elif", ["Özel havuz", "Akıllı ev"]),
    ("Yatırımlık İmarlı Arsa", "Manisa", "Turgutlu", "Arsa", "Arsa", "Satılık", 2350000, 600, 0, 0, "murat", ["İmarlı", "Yola cephe", "Tapulu"]),
    ("Cadde Üstü Dükkan", "Ankara", "Çankaya", "İşyeri", "Dükkan", "Kiralık", 85000, 120, 0, 1, "murat", ["Yüksek tavan", "Vitrin"]),
    ("Plaza Katı Ofis", "İstanbul", "Levent", "İşyeri", "Ofis", "Satılık", 12400000, 260, 0, 2, "elif", ["Otopark", "Toplantı salonu"]),
    ("Taş Ev, Tarihi Doku", "İzmir", "Urla", "Konut", "Müstakil", "Satılık", 9700000, 175, 3, 2, "elif", ["Taş mimari", "Avlu"]),
    ("Organize Sanayi Arsası", "Manisa", "Saruhanlı", "Arsa", "Arsa", "Kiralık", 45000, 2400, 0, 0, "murat", ["Sanayi imarlı", "Elektrik"]),
]


class Command(BaseCommand):
    help = "Demo kullanıcıları ve ilanları ekler (yalnızca geliştirme için)."

    def add_arguments(self, parser):
        parser.add_argument("--reset", action="store_true", help="Mevcut ilanları silip yeniden ekler")

    def handle(self, *args, **opts):
        pw = os.getenv("SEED_PASSWORD", "Demo1234!")
        spec = [("admin@demo.com", "Yönetici", "admin", ""), ("danisman@demo.com", "Elif Kaya", "agent", "0555 111 22 33"),
                ("murat@demo.com", "Murat Demir", "agent", "0555 444 55 66"), ("kullanici@demo.com", "Ayşe Yılmaz", "user", "")]
        users = {}
        for email, name, role, phone in spec:
            u, _ = User.objects.get_or_create(email=email, defaults={"name": name, "role": role, "phone": phone})
            u.name, u.role, u.phone = name, role, phone
            u.is_staff = u.is_superuser = role == "admin"
            u.set_password(pw)
            u.save()
            users[email.split("@")[0]] = u
        agents = {"elif": users["danisman"], "murat": users["murat"]}
        if opts["reset"]:
            Listing.objects.all().delete()
        if not Listing.objects.exists():
            for t, city, dist, cat, typ, mode, price, m2, beds, baths, ag, feats in LISTINGS:
                Listing.objects.create(agent=agents[ag], title=t, city=city, district=dist, cat=cat, type=typ, mode=mode,
                                       price=price, m2=m2, beds=beds, baths=baths, features=feats)
        self.stdout.write(self.style.SUCCESS(f"Hazır: {User.objects.count()} kullanıcı, {Listing.objects.count()} ilan. Şifre: {pw}"))
