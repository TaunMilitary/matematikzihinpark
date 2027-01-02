# ZihinPark — Android APK Derleme ve İmzalama Yönergesi

> **Önemli Not:** AI Studio bulut çalışma ortamında Java (JDK), Gradle ve Android SDK bulunmadığı için `.apk` dosyası doğrudan bu sunucuda derlenemez. Projenin tüm web derlemesi, `capacitor.config.ts` dosyası, `VITE_API_BASE_URL` desteği ve otomatik bulut APK iş akışı (`.github/workflows/build-android-apk.yml`) hazırdır.

## 0. Android Studio Kurmadan Bulutta APK Üretme (En Kolay Yol — GitHub Actions)

Bilgisayarınıza Android Studio veya SDK kurmadan doğrudan indirilebilir `.apk` oluşturmak için:

1. Bu projeyi GitHub deponuza aktarın (AI Studio'dan GitHub'a aktar veya ZIP indirip yükle).
2. GitHub deponuzda **Actions** sekmesini açın.
3. Sol menüden **Build Android APK** iş akışını seçin ve **Run workflow** butonuna tıklayın (isteğe bağlı olarak Zeki AI için yayınladığınız sunucu adresini `api_base_url` alanına girebilirsiniz).
4. Yaklaşık 2–3 dakika sonra iş akışı tamamlandığında **Artifacts** bölümünden **`ZihinPark-debug-apk`** dosyasını indirip Android telefonunuza kurabilirsiniz.

## 1. Yerel Bilgisayarda Derleme Gereksinimleri

- Node.js 20+ ve npm 10+
- Java Development Kit (JDK 17 veya 21)
- Android Studio (Android SDK Platform 34+, Android SDK Build-Tools)

## 2. Bağımlılıkları Yükleme ve Web Paketini Derleme

```bash
npm install
npm install -D @capacitor/cli @capacitor/android
npm run build
```

## 3. Android Projesini Oluşturma ve Senkronize Etme

İlk kurulumda Android projesini oluşturun:

```bash
npx cap add android
```

Web kaynaklarında her değişiklik sonrası Android projesini güncelleyin:

```bash
npm run cap:sync
```

## 4. Üretim Sunucu Adresi ve Yapay Zekâ Güvenliği

- Gemini API anahtarı (`GEMINI_API_KEY`) **asla** Android uygulamasının istemci paketine gömülmemelidir.
- Sunucu tarafı Express API'nizi (`server.ts`) Cloud Run veya güvenli HTTPS bir sunucuya dağıtın.
- İstemcinin bu API'ye erişmesi için derleme öncesi `.env.production` içinde `VITE_API_BASE_URL="https://sunucu-adresiniz.com"` tanımlayın.
- API sunucusu erişilemez veya cihaz çevrimdışı olduğunda ZihinPark tüm ders anlatımları, soru bankası, sanal laboratuvar, oyunlar ve ilerleme kaydıyla çevrimdışı çalışmaya devam eder.

## 5. Hata Ayıklama (Debug) APK Derleme

```bash
cd android
./gradlew assembleDebug
```

Üretilen APK yolu:
`android/app/build/outputs/apk/debug/app-debug.apk`

## 6. Yayın (Release) APK / AAB İmzalama Adımları

1. İmzalama anahtarı (Keystore) oluşturun:

```bash
keytool -genkey -v -keystore zihinpark-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias zihinpark
```

2. `android/app/build.gradle` içindeki `signingConfigs.release` bloğu hazırdır; aşağıdaki ortam değişkenlerini (veya Gradle `-P` özelliklerini) tanımlayarak imzalayabilirsiniz (anahtarı ve şifreleri **asla** repoya commit etmeyin):
   - `ANDROID_KEYSTORE_PATH` — `.jks` dosyasının tam yolu
   - `ANDROID_KEYSTORE_PASSWORD` — keystore şifresi
   - `ANDROID_KEY_ALIAS` — anahtar takma adı (örn. `zihinpark`)
   - `ANDROID_KEY_PASSWORD` — anahtar şifresi
   - GitHub Actions'ta `build_type: release` için ek olarak `ANDROID_KEYSTORE_BASE64` secret'ı tanımlanır.
3. İmzalı Release APK veya Google Play AAB üretin:

```bash
cd android
./gradlew assembleRelease
# veya Google Play için:
./gradlew bundleRelease
```

Çıktı yolları:
- APK: `android/app/build/outputs/apk/release/app-release.apk`
- AAB: `android/app/build/outputs/bundle/release/app-release.aab`
