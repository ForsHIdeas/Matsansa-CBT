# Matsansa CBT `v3.8.7` (Build 30) — MTsN 1 Kota Makassar × ForsH

Portal resmi, dokumentasi, **Dashboard Pengawas Pro (WASM + Edge Cache)**, dan server **Auto-Update (`update.json`)** untuk **Matsansa CBT** milik **MTsN 1 Kota Makassar** (kolaborasi resmi **MTsN 1 Kota Makassar × ForsH**).

## Fitur Utama `v3.8.7` (Build 30)

- **Arsitektur Native & Web Hibrida:** **Kotlin + Rust + C + C++20 + WebAssembly (WASM)**
- **13/13 Zero-Plaintext Vault AES-256-CBC + GZIP:** Seluruh aset UI, logo, font, dan audio didekripsi hanya di RAM
- **4 Izin Bersih:** Hanya `INTERNET`, `ACCESS_NETWORK_STATE`, `CAMERA`, dan `HIDE_OVERLAY_WINDOWS` (lolos Play Protect & tanpa izin spyware)
- **1-Tap Direct Update & Fresh-Install 4-Step Tutorial:** Ketuk banner Home atau ikon Lonceng untuk langsung update tanpa buka Setting
- **Backend Edge Cache (`CacheService.getScriptCache()`):** Cache cerdas 60s–120s untuk `Pengaturan`, `buildPaketSoal`, kunci penilaian, serta snapshot Dashboard dengan invalidasi otomatis saat mutasi data
- **6 Tema APK & 12 Font Offline:** *Matsansa Emerald*, *Midnight Gold*, *Sakura Crimson*, *Ocean Sunset*, *Graphite Carbon*, *Terracotta Akademik*, serta 12 font offline termasuk *Poppins*, *Montserrat*, dan *Times New Roman*
- **Dashboard Pengawas Pro (Untuk Panitia/Guru via Apps Script / Google Sites):** Collapsible Sidebar (`◧`), **Chart Switcher** (Diagram Lingkaran & Diagram Balok), **3 Tema Dashboard** (*Editorial Pro*, *Hijau Emerald*, *Midnight Gold Pro*), Ganti & Reset Password Dinamis (salted SHA-256 zero-plaintext), Hapus Log Keamanan, **Mockup HP 3D Auto-Slide 6 Tema APK**, serta dukungan embed Google Sites (`?api=`). *(Link menuju dashboard sengaja disembunyikan dari halaman portal unduh siswa `index.html`).*

## Isi Repositori GitHub Pages

- `index.html`, `styles.css`, `app.js` — Website Portal Unduh & Fitur Resmi `v3.8.7 (Build 30)` (otomatis membaca `update.json`)
- `dashboard.html` — Dashboard Pengawas Pro (WASM Accelerator + Collapsible Sidebar + 3-Mode Hybrid: GAS iframe / HTML Online `/exec` / HTML Mandiri SHA-256)
- `logo_mtsn.png`, `logo_forsh.png` — Aset logo resmi **MTsN 1 Kota Makassar** & **ForsH**
- `update.json` — Manifest Auto-Update HTTPS bebas BOM
- `MatsansaCBT.apk` — File rilis APK resmi `v3.8.7 (Build 30)` bertanda tangan Triple v1+v2+v3
- `.nojekyll` — Konfigurasi statis GitHub Pages

## Alamat Resmi Aktif

- **Portal Unduh:** `https://forshideas.github.io/matsansa-cbt/`
- **Dashboard Pengawas Web:** `https://forshideas.github.io/matsansa-cbt/dashboard.html`
- **Endpoint Auto-Update APK:** `https://forshideas.github.io/matsansa-cbt/update.json`
- **Direct Download APK:** `https://ForsHIdeas.github.io/matsansa-cbt/MatsansaCBT.apk`
