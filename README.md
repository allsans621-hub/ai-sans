# AI Floating Assistant

Starter Android project: HTML/CSS/JS WebView UI + Kotlin floating overlay service. Manga-inspired monochrome/red styling.

## Build
1. Extract ZIP and open the folder in Android Studio (recent version).
2. Allow Gradle sync; install Android SDK Platform 35 and a compatible JDK (Android Studio bundled JDK is recommended).
3. Run on Android 8+ device.
4. In the UI tap **FLOAT**, approve the Android “display over other apps” permission. Android may then require starting the service again.
5. Bubble can be dragged; tap to toggle the WebView panel.
6. API Settings: set base URL (usually `https://api.openai.com/v1`), API key, and model; Test/Simpan. Use a vision-capable model for image prompts.

## Memasukkan API Key secara manual di script
1. Buka folder proyek dan masuk ke `app/src/main/assets/`.
2. Buka file `app.js` menggunakan editor teks (Android Studio, VS Code, atau editor teks lainnya).
3. Cari blok `KONFIGURASI API MANUAL` di bagian paling atas file.
4. Ubah `API_KEY: 'PASTE_API_KEY_DI_SINI'` menjadi API key Anda, contoh `API_KEY: 'sk-...key...'`. Jangan bagikan key ini.
5. Sesuaikan `API_BASE_URL` dengan provider (default OpenAI: `https://api.openai.com/v1`).
6. Ubah `MODEL` ke model yang tersedia pada provider, default `gpt-4o-mini`.
7. Simpan file, buka proyek di Android Studio, lalu build/install ulang APK.
8. Tombol API di aplikasi hanya membantu mengetes koneksi; konfigurasi utama dibaca dari blok script tersebut.

**Keamanan:** API key yang ditanam dalam APK dapat diekstrak oleh orang lain. Gunakan key terpisah dengan batas penggunaan, jangan distribusikan APK berisi key pribadi/bernilai tinggi, dan untuk aplikasi publik gunakan backend proxy.

## API format
The UI uses `POST {base}/chat/completions`, bearer authorization, and standard chat messages including `image_url` data URIs for uploaded images. Base URL should be the API root ending `/v1`, not the completions route. Test checks `/models`.

## Important limitations in this starter
- Gallery image upload and chat API requests are implemented in the Web UI.
- Floating overlay bubble and panel are implemented in Kotlin.
- Screenshot button is currently a UI placeholder: a production MediaProjection capture pipeline must request consent, capture via VirtualDisplay/ImageReader, convert to JPEG data URI, and pass that URI to the WebView. This project does **not** capture screens yet, and it never captures without consent.
- Camera capture (direct camera intent) is not implemented; image input currently uses the gallery/file picker.
- API keys are stored in WebView local storage. This is convenient for a prototype but not secure against device compromise; avoid embedding personal/production keys in shared builds. For production use a backend proxy and secret management.
- Overlay window behavior varies by Android vendor; Android 13+ notification permission/foreground service restrictions may affect service startup.

## File structure
- `app/src/main/assets/index.html`, `style.css`, `app.js`: UI and API client
- `app/src/main/java/id/aifloatingassistant/`: Kotlin activity, bridge, floating service
- `app/src/main/AndroidManifest.xml`: Android permissions/service declarations

This is a working prototype scaffold, not a production-ready app. See limitation list before distributing.
