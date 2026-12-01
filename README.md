# Matsansa CBT `v4.1` (Build 32) — MTsN 1 Kota Makassar × ForsH

Portal resmi, dokumentasi rilis, dan server **Auto-Update (`update.json`)** untuk aplikasi ujian digital **Matsansa CBT** milik **MTsN 1 Kota Makassar** (kolaborasi resmi **MTsN 1 Kota Makassar × ForsH**).

## Fitur Utama `v4.1` (Build 32)

- **Antarmuka Penuh Layar Sederhana & Grid `3-3-2`:** Tampilan fokus tanpa Globe, huruf dan logo lebih besar, serta 8 tombol utama di bagian bawah (6 menu utama + **Notifikasi** & **Keluar**).
- **Pinch-to-Zoom Anti-Hold Guard:** Gestur cubit dua jari aktif di seluruh layar APK (`user-scalable=yes, maximum-scale=3.0`) untuk memperbesar teks soal, rumus, maupun gambar.
- **2 Tema Resmi & 4 Font Terkurasi:** *Matsansa Emerald* & *Midnight Gold*, dengan 4 pilihan font offline (*Normal Modern*, *Minecraft Pixel*, *Poppins Modern*, *Montserrat*).
- **Arsitektur Ramping Kotlin + Rust + C11 Vault:** Modul C++20 Turbo dan WebAssembly dilepas agar lebih ringan; tersisa **4 pustaka native resmi** (`libmatsansa_core.so`, `libmatsansa_vault.so`) dan **12/12 Zero-Plaintext Vault AES-256** (didekripsi hanya di RAM).
- **8 Izin Resmi Android (Zero Spyware):** `INTERNET`, `ACCESS_NETWORK_STATE`, `CAMERA`, `HIDE_OVERLAY_WINDOWS`, `SYSTEM_ALERT_WINDOW`, `REQUEST_INSTALL_PACKAGES`, `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`, dan `REORDER_TASKS`.
- **Keamanan Sesi Ujian Terukur:** Hitung mundur **Logout 1 = 3 detik**, blokir **Floating App permanen hingga Logout 2**, volume alarm **Hayo 60%, Sematkan Layar 8 detik, Animasi Virus 1.5 detik, & Back Lock 100%**, serta **1-Tap Direct In-App Update** tanpa browser.
- **Converter Soal Guru & Auto-Superscript Aman:** Dashboard Pengawas (via Google Apps Script) dilengkapi converter offline `.docx` / `.xlsx` / `.csv` / `.tsv` / paste ke JSON, serta konversi pangkat matematika (`2^4` → `2<sup>4</sup>`) di `Kode.gs` & APK dengan sanitasi HTML anti-XSS.
- **Redesign `unslop`:** Portal unduh dan Dashboard Pengawas diperbarui agar tenang, bersih, dan mudah dibaca.

## Verifikasi Rilis `v4.1` (Build 32)

- **Package:** `com.mtsn1makassar.matsansacbt` (`versionCode=32`, `versionName=4.1`, Android 7–15)
- **Ukuran APK:** `1.727.497 byte` (~1,64 MB)
- **SHA-256 APK:** `E58EA9A32272FBF0CFCA66DD9235C81E32732C0D630A970F61EFD90FA5A797F3`
- **Audit Forensik & Keamanan:** `VAULT_ENC=12` · `OFFICIAL_SO=4` · `FOREIGN_SO=0` · `PLAINTEXT=0` · Signature APK v2+v3 · Windows Defender: 0 ancaman.

## Isi Repositori GitHub Pages

- `index.html`, `styles.css`, `app.js` — Website Portal Unduh Resmi `v4.1 (Build 32)` (otomatis membaca `update.json`)
- `logo_mtsn.png`, `logo_forsh.png` — Aset logo resmi **MTsN 1 Kota Makassar** & **ForsH**
- `update.json` — Manifest Auto-Update HTTPS (UTF-8 tanpa BOM)
- `MatsansaCBT.apk` — File rilis APK resmi `v4.1 (Build 32)`
- `.nojekyll` — Konfigurasi statis GitHub Pages

> **Catatan:** Dashboard Pengawas (`dashboard.html`) & backend (`Kode.gs`) berjalan terpisah di **Google Apps Script** dan sengaja tidak dipublikasikan di repositori unduh siswa ini.

## Alamat Resmi Aktif

- **Portal Unduh:** [https://forshideas.github.io/Matsansa-CBT/](https://forshideas.github.io/Matsansa-CBT/)
- **Endpoint Auto-Update APK:** [https://forshideas.github.io/Matsansa-CBT/update.json](https://forshideas.github.io/Matsansa-CBT/update.json)
- **Direct Download APK:** [https://forshideas.github.io/Matsansa-CBT/MatsansaCBT.apk](https://forshideas.github.io/Matsansa-CBT/MatsansaCBT.apk)
