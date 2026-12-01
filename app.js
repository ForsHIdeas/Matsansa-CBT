(function () {
  const manifestHref = new URL('./update.json', window.location.href).href;
  const manifestEl = document.getElementById('manifest-url');
  if (manifestEl) manifestEl.textContent = manifestHref;

  fetch('./update.json?t=' + Date.now())
    .then(r => r.json())
    .then(data => {
      if (data.versionName) {
        const vl = document.getElementById('ver-label');
        if (vl) vl.textContent = 'v' + data.versionName;
        const hp = document.getElementById('hero-ver-pill');
        if (hp) hp.textContent = 'v' + data.versionName + ' (Build ' + (data.versionCode || 32) + ')';
      }
      if (data.versionCode) {
        const bc = document.getElementById('build-chip');
        if (bc) bc.textContent = 'Build ' + data.versionCode;
      }
      if (data.changelog) {
        const cl = document.getElementById('changelog-text');
        if (cl) cl.textContent = data.changelog;
      }
      if (data.sha256) {
        const sh = document.getElementById('sha-box');
        if (sh) sh.textContent = data.sha256;
      }
      if (data.apkUrl) {
        const b1 = document.getElementById('btn-download-main');
        const b2 = document.getElementById('nav-dl-btn');
        if (b1) b1.href = data.apkUrl;
        if (b2) b2.href = data.apkUrl;
      }
    })
    .catch(() => {
      const cl = document.getElementById('changelog-text');
      if (cl) cl.textContent = 'Matsansa CBT v4.1 (Build 32) — Antarmuka penuh layar 3-3-2 tanpa Globe, Pinch-to-Zoom, 2 Tema, 4 Font, arsitektur ringan Kotlin + Rust + C11 Vault (12/12 AES-256, 8 Izin Resmi), Logout 1 (3 detik), blokir Floating App permanen sampai Logout 2, Alarm Hayo 60%, dan Converter Soal Word/Excel/Sheets.';
    });

  window.copyUpdateManifestUrl = function () {
    const lbl = document.getElementById('copy-manifest-label');
    const setCopied = () => {
      if (!lbl) return;
      lbl.textContent = 'Tersalin';
      setTimeout(() => { lbl.textContent = 'Salin update.json'; }, 2000);
    };
    const fallback = () => {
      let ok = false;
      try {
        const ta = document.createElement('textarea');
        ta.value = manifestHref;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e) {}
      if (ok) setCopied();
      else prompt('Salin link update.json:', manifestHref);
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(manifestHref).then(setCopied).catch(fallback);
      } else {
        fallback();
      }
    } catch (e) {
      fallback();
    }
  };

  const slides = [
    `<div class="p-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <strong style="font-size:12px;color:#111815;">Siswa MTsN 1 Kota Makassar</strong>
        <span style="font-family:monospace;font-size:10.5px;color:#064e3b;background:#e6f4ee;padding:2px 6px;border-radius:6px;">IX-A</span>
      </div>
      <div style="font-size:11px;color:#42504a;">Antarmuka penuh layar tanpa Globe dengan teks dan logo lebih jelas.</div>
      <div class="p-grid8">
        <div class="p-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5.5C7 4.2 10 4.6 12 6.8V19c-2-1.8-5-2.2-8-1V5.5z"/><path d="M20 5.5c-3-1.3-6-.9-8 1.3V19c2-1.8 5-2.2 8-1V5.5z"/></svg><span>Ujian</span></div>
        <div class="p-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="4" width="12" height="16" rx="2"/><path d="M8 9h4M8 13h2"/><path d="M15 16.5l1 1 2-2"/></svg><span>Check</span></div>
        <div class="p-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.5 1.8-2 3-2s2.4.5 3 2"/></svg><span>Profil</span></div>
        <div class="p-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2"/></svg><span>Setting</span></div>
        <div class="p-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l7 3v5.5c0 4.5-2.9 7.8-7 9.5-4.1-1.7-7-5-7-9.5V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg><span>Panduan</span></div>
        <div class="p-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M4 8l8 5 8-5"/></svg><span>Saran</span></div>
        <div class="p-tile bell"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg><span>Notif</span></div>
        <div class="p-tile exit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg><span>Keluar</span></div>
      </div>
    </div>
    <div class="p-card">
      <div style="font-size:11px;font-weight:600;color:#064e3b;">Grid 3-3-2 di bagian bawah</div>
      <div style="font-size:10.5px;color:#42504a;margin-top:2px;">Tombol Notifikasi dan Keluar mudah dijangkau satu ibu jari.</div>
    </div>`,

    `<div class="p-card">
      <div style="font-size:11px;font-weight:600;color:#111815;margin-bottom:8px;">2 Tema Resmi Terkurasi</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div style="border:1px solid #cde5da;background:#f1fbf7;border-radius:8px;padding:8px;">
          <div style="height:10px;border-radius:4px;background:#047857;margin-bottom:6px;"></div>
          <div style="font-size:10.5px;font-weight:600;color:#064e3b;">Matsansa Emerald</div>
        </div>
        <div style="border:1px solid #e6d8b5;background:#faf7f0;border-radius:8px;padding:8px;">
          <div style="height:10px;border-radius:4px;background:#0f172a;margin-bottom:6px;"></div>
          <div style="font-size:10.5px;font-weight:600;color:#0f172a;">Midnight Gold</div>
        </div>
      </div>
    </div>
    <div class="p-card">
      <div style="font-size:11px;font-weight:600;color:#111815;margin-bottom:4px;">Pinch-to-Zoom &amp; 4 Font Offline</div>
      <div style="font-size:10.5px;color:#42504a;">Normal Modern · Minecraft Pixel · Poppins Modern · Montserrat</div>
      <div style="font-size:10.5px;color:#064e3b;margin-top:6px;">Cubitan dua jari aktif untuk memperbesar soal dan rumus 2<sup>4</sup> + x<sup>2</sup>.</div>
    </div>`,

    `<div class="p-card">
      <div style="font-size:11px;font-weight:600;color:#111815;margin-bottom:6px;">Arsitektur Ringan v4.1</div>
      <div style="font-size:10.5px;color:#42504a;line-height:1.5;">Kotlin + Rust + C11 Vault tanpa C++20 Turbo dan WebAssembly.</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
        <span style="background:#e6f4ee;color:#064e3b;padding:3px 7px;border-radius:6px;font-size:10px;font-family:monospace;">12/12 AES-256</span>
        <span style="background:#e6f4ee;color:#064e3b;padding:3px 7px;border-radius:6px;font-size:10px;font-family:monospace;">4 Native .so</span>
        <span style="background:#e6f4ee;color:#064e3b;padding:3px 7px;border-radius:6px;font-size:10px;font-family:monospace;">8 Izin Resmi</span>
      </div>
    </div>
    <div class="p-card">
      <div style="font-size:11px;font-weight:600;color:#111815;">Pengamanan Sesi Ujian</div>
      <div style="font-size:10.5px;color:#42504a;margin-top:3px;">Logout 1 = 3 detik · Floating App diblokir sampai Logout 2 · Alarm Hayo 60%.</div>
    </div>`
  ];

  let curSlide = 0;
  window.setPreviewSlide = function (idx) {
    curSlide = idx;
    const st = document.getElementById('phone-stage');
    if (st) st.innerHTML = slides[idx] || slides[0];
    document.querySelectorAll('.p-tab').forEach(b => {
      b.classList.toggle('active', Number(b.getAttribute('data-slide')) === idx);
    });
  };
  setPreviewSlide(0);
})();
