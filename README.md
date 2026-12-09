# Vakit — Çok Formatlı Multimedya Platformu (Tasarım)

Android TV ve Android Mobil için statik HTML ekran tasarımları, tasarım sistemi ve bileşen örnekleri.

## Tasarım sistemi

Ana sistem **Siyah & Gold**'dur: obsidyen siyah yüzeyler, şampanya altını (`#D4AF37`) vurgu, beyaz tipografi.
Yazı tipleri: Bodoni Moda (başlıklar), Raleway (arayüz), JetBrains Mono (zaman kodları).
Ayrıntılar: `design/tasarim-sistemi-siyah-gold.md`

`design/arsiv-yesil-tasarim-sistemi.md` eski zümrüt yeşili sistemidir ve artık kullanılmamaktadır. Yalnızca referans için tutulmaktadır.

## Yapı

```
index.html                          Tüm ekranların dizini
screens/tv/<ekran>/code.html        Android TV ekranları (16)
screens/mobile/<ekran>/code.html    Android Mobil ekranları (16)
components/                         badge, button, card, tabs, typography
design/                             Tasarım sistemi dokümanları ve referans görsel
assets/                             Yerel görseller için (boş)
.github/workflows/pages.yml         GitHub Pages dağıtımı
```

## Derleme ve yayınlama (GitHub)

1. Bu klasörü bir GitHub deposuna yükleyin ve `main` dalına gönderin.
2. **Settings → Pages → Build and deployment → Source: GitHub Actions** seçin.
3. `.github/workflows/pages.yml` siteyi otomatik yayınlar.

## Bilinen notlar

- Görseller `lh3.googleusercontent.com` üzerinden yükleniyor. Bu bağlantılar geçici olabilir. Kalıcı kullanım için görselleri `assets/` klasörüne indirip `src` değerlerini güncelleyin.
- Stil için Tailwind CDN kullanılıyor. Üretim için Tailwind CLI ile derlenmiş CSS önerilir.
- TV ekranlarında D-pad odağı için 2px altın halka (`:focus-visible`) kullanılır.
