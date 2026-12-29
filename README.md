# matematikzihinpark — ZihinPark (7. Sınıf Matematik ve Fen Bilimleri)

2026–2027 MEB Türkiye Yüzyılı Maarif Modeli (TYMM) 7. sınıf Matematik ve Fen Bilimleri dersleri için geliştirilmiş; göz sağlığı temalı, çevrimdışı çalışabilen (PWA), sanal laboratuvarlı ve yapay zekâ öğretmenli dijital eğitim platformu.

## Hızlı Başlangıç (Yerel Çalıştırma)

```bash
npm install
cp .env.example .env
# .env içine GEMINI_API_KEY değerinizi ekleyin (opsiyonel; API anahtarı olmadan da dersler ve oyunlar çevrimdışı çalışır)
npm run dev
```

Uygulama `http://localhost:3000` adresinde açılır.

## GitHub Actions ile Android APK Derleme

Bilgisayarınıza Android Studio kurmadan doğrudan `.apk` üretmek için:

1. Bu depoda üst menüden **Actions** sekmesini açın.
2. **Build Android APK** iş akışını seçin ve **Run workflow** butonuna tıklayın.
3. İşlem tamamlandığında **Artifacts** bölümünden **`ZihinPark-debug-apk`** dosyasını indirip Android cihazınıza kurun.

Yerel Android Studio / Google Play imzalı `.aab` derleme adımları için `ANDROID_BUILD.md` dosyasına bakın.
