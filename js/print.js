/* =========================================================
   Mode cetak untuk PDF: buka index.html?print, lalu Ctrl+P.
   Tiap slide menjadi satu halaman 16:9 (1920x1080) dengan semua poin sudah tampil.
   Slide yang isinya baru muncul lewat klik dicetak per keadaan penting
   (tab, status loading/error/empty, dan sebagainya).
   Tambahkan &p=N di alamat (misalnya ?print&p=5) untuk melihat satu halaman saja.
   ========================================================= */
(() => {
  "use strict";
  if (!/[?&]print(&|$)/.test(location.search)) return;
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  async function build() {
    document.body.classList.add("reduce-motion", "print-mode");
    const stage = document.getElementById("stage");
    const slides = $$(".slide");
    const brandHtml = document.getElementById("brand").outerHTML.replace(' id="brand"', ' class="print-brand"');
    const pages = [];

    const snap = (sl) => {
      const c = sl.cloneNode(true);
      /* id sengaja dipertahankan: banyak aturan gaya memakai id (#cover, #rsRows, ...). Id ganda tidak masalah untuk cetak statis. */
      $$("[data-count]", c).forEach(e => { e.textContent = e.dataset.count; });   // angka yang dianimasikan: langsung tampil nilai akhir
      c.removeAttribute("inert"); c.removeAttribute("aria-hidden");
      $$("[inert]", c).forEach(e => e.removeAttribute("inert"));
      c.className = "slide print-page" + (sl.classList.contains("dark") ? " dark" : "");
      if (sl.id !== "cover") c.insertAdjacentHTML("afterbegin", brandHtml);
      pages.push(c);
    };
    const click = async (el) => { if (el) { el.click(); await sleep(120); } };

    for (let i = 0; i < slides.length; i++) {
      const sl = slides[i], id = sl.id;
      const maxStep = Math.max(1, +(sl.dataset.steps || 1)) - 1;
      Deck.go(i, id === "penutup" ? 0 : maxStep);
      await sleep(180);

      if (id === "penutup") {                       // dua tahap: ringkasan, lalu penutup
        snap(sl); Deck.go(i, 1); await sleep(180); snap(sl);
      } else if (id === "uji-lain") {               // tiga tab
        for (const b of $$("#uxSeg button", sl)) { await click(b); snap(sl); }
      } else if (id === "keadaan") {                // loading, error, empty, ada data
        for (const b of $$("#leSeg button", sl)) { await click(b); snap(sl); }
      } else if (id === "api") {                    // dua endpoint pertama, lengkap dengan respons
        for (const k of [0, 1]) { await click($$("#apiSeg button", sl)[k]); await click($("#apiGo")); await sleep(300); snap(sl); }
      } else if (id === "state") {                  // hasil setelah pesan terkirim
        await click($("#stOk")); await sleep(500); snap(sl);
      } else if (id === "sprint") {                 // contoh tugas sampai Done
        await click($$("#wfSteps button", sl)[3]); snap(sl);
      } else {
        snap(sl);
      }
    }

    $$(".slide").forEach(s => s.remove());
    ["hud", "overview", "help", "progress", "brand"].forEach(x => { const e = document.getElementById(x); if (e) e.remove(); });
    const grain = document.querySelector(".grain"); if (grain) grain.remove();

    const only = /[?&]p=(\d+)/.exec(location.search);
    pages.forEach((p, k) => { if (!only || +only[1] === k + 1) stage.appendChild(p); });
    document.title = "Raven Pitch Deck (mode cetak, " + pages.length + " halaman)";
    const hint = document.createElement("div");
    hint.className = "print-hint";
    hint.textContent = "Mode PDF: " + pages.length + " halaman. Tekan Ctrl+P, pilih Simpan sebagai PDF, margin Tidak ada, dan aktifkan Grafik latar.";
    document.body.appendChild(hint);
    window.__printPages = pages.length;
    window.__printReady = true;
  }
  const $ = (s) => document.querySelector(s);
  addEventListener("load", () => setTimeout(build, 500));
})();
