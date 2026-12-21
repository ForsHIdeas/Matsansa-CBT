# Matsansa CBT `v5.2` (Build 34) — MTsN 1 Kota Makassar × ForsHIdeas

Portal resmi, dokumentasi rilis, dan server **Auto-Update (`update.json`)** untuk aplikasi ujian digital **Matsansa CBT** milik **MTsN 1 Kota Makassar** (kolaborasi resmi **MTsN 1 Kota Makassar × ForsHIdeas**).

## Fitur Utama `v5.2` (Build 34)

- **UI Bersih Tanpa Emoji & Grid Simetris `3×2`:** 6 tombol menu utama berukuran seragam (**Ujian**, **Riwayat Ujian**, **Profil User**, **Setting**, **Notifikasi**, **Keluar**). Tombol **Panduan** dipindah ke header (gaya identik dengan **Refresh**), tombol **Home** berwarna kuning, dan animasi hold penuh aktif pada tombol **Notifikasi** (kuning/amber) & **Keluar** (merah).
- **Font Default Montserrat & Pinch-to-Zoom:** Font default aplikasi otomatis menggunakan **Montserrat** (dengan migrasi otomatis dari versi lama), serta gestur cubit dua jari tetap aktif di seluruh layar APK (`user-scalable=yes, maximum-scale=3.0`).
- **2 Tema Resmi & 4 Font Offline:** *Matsansa Emerald* & *Midnight Gold*, dengan pilihan *Montserrat* (default), *Normal Modern*, *Minecraft Pixel*, dan *Poppins Modern*.
- **1-Click Logout 5 Detik & Riwayat Versi Ringkas:** Proses keluar 1 klik (2 detik simpan data + 3 detik siap keluar langsung ke Home Android tanpa mematikan layar). Popup riwayat versi tampil ringkas dengan tombol **`×` merah** di bagian atas, serta animasi virus dihapus agar perpindahan halaman instan.
- **Header & Status Ringkas Aman:** Kolaborasi **MTsN 1 Kota Makassar × ForsHIdeas** tampil di area header; kartu atas (**Keamanan `12/12 Utuh`**, **Riwayat**) tampil ringkas tanpa interaksi teknis, dan detail teknis keamanan di menu **Setting** disembunyikan dari tampilan APK.
- **FloatingAppGuard `v5.0` & Arsitektur Ramping:** Deteksi layar kedua / *screen mirroring* (cast/HDMI) via `DisplayManager` + proteksi overlay live, tetap ramah siswa (0 *false-positive* untuk Opsi Pengembang & aplikasi pribadi). Tetap **4 pustaka native resmi** (`libmatsansa_core.so`, `libmatsansa_vault.so`) dan **12/12 Zero-Plaintext Vault AES-256**.
- **8 Izin Resmi Android (Zero Spyware):** `INTERNET`, `ACCESS_NETWORK_STATE`, `CAMERA`, `HIDE_OVERLAY_WINDOWS`, `SYSTEM_ALERT_WINDOW`, `REQUEST_INSTALL_PACKAGES`, `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`, dan `REORDER_TASKS`.
- **Converter Soal Guru & Auto-Superscript Aman:** Dashboard Pengawas (via Google Apps Script) dilengkapi tombol **`Convert ke JSON`** untuk file `.docx` / `.xlsx` / `.csv` / `.tsv` / paste, validasi otomatis (*Valid* / *Perlu Cek* / *Total*), serta konversi pangkat matematika (`2^4` → `2<sup>4</sup>`) dengan sanitasi HTML anti-XSS.
- **Redesign Editorial Anti-AI-Slop:** Portal unduh dan Dashboard Pengawas diperbarui agar bersih, flat, tajam, dan mudah dibaca.

## Verifikasi Rilis `v5.2` (Build 34)

- **Package:** `com.mtsn1makassar.matsansacbt` (`versionCode=34`, `versionName=5.2`, Android 7–15)
- **Ukuran APK:** `1.727.497 byte` (~1,65 MB)
- **SHA-256 APK:** `FDC600F2A1F0AD8D7BE0C1B4DAA2E1892D8B4553D7AB72AE424C26264D8AF277`
- **Audit Forensik & Keamanan:** `VAULT_ENC=12` · `OFFICIAL_SO=4` · `FOREIGN_SO=0` · `PLAINTEXT=0` · Signature APK v2+v3.

## Isi Repositori GitHub Pages

- `index.html`, `styles.css`, `app.js` — Website Portal Unduh Resmi `v5.2 (Build 34)` (otomatis membaca `update.json`)
- `logo_mtsn.png`, `logo_forsh.png` — Aset logo resmi **MTsN 1 Kota Makassar** & **ForsHIdeas**
- `update.json` — Manifest Auto-Update HTTPS (UTF-8 tanpa BOM)
- `MatsansaCBT.apk` — File rilis APK resmi `v5.2 (Build 34)`
- `README.md` — Dokumentasi rilis `v5.2 (Build 34)`
- `.nojekyll` — Konfigurasi statis GitHub Pages

> **Catatan:** Dashboard Pengawas (`dashboard.html`) & backend (`Kode.gs`) berjalan terpisah di **Google Apps Script** dan sengaja tidak dipublikasikan di repositori unduh siswa ini.

## Alamat Resmi Aktif

- **Portal Unduh:** [https://forshideas.github.io/Matsansa-CBT/](https://forshideas.github.io/Matsansa-CBT/)
- **Endpoint Auto-Update APK:** [https://forshideas.github.io/Matsansa-CBT/update.json](https://forshideas.github.io/Matsansa-CBT/update.json)
- **Direct Download APK:** [https://forshideas.github.io/Matsansa-CBT/MatsansaCBT.apk](https://forshideas.github.io/Matsansa-CBT/MatsansaCBT.apk)

Dashboard guru dan pengiriman hasil ujian belum diverifikasi secara online untuk build ini. Tes dengan data dummy sebelum ujian resmi.
