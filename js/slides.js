/* =========================================================
   Raven pitch deck · isi dinamis dan interaksi per slide
   Data diambil dari raven-web (team.data.js, README, kode).
   ========================================================= */
(() => {
  "use strict";
  const { $, $$ } = Deck;
  const IC = (n) => `<svg class="ic"><use href="#i-${n}"/></svg>`;
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* abaikan */ } }
  };

  /* ---------- data tim (raven-web/src/features/team/team.data.js + README) ---------- */
  const team = [
    { name: "Rizky", full: "Rizky Sandi Pratama", pos: "CEO", role: "IT Business Analyst", photo: "img/rizky.webp",
      focus: "Menerjemahkan kebutuhan bisnis klien menjadi requirement yang jelas dan terukur.",
      sp: ["Requirement analysis", "User story dan scope", "Pemetaan proses bisnis", "Komunikasi stakeholder"],
      pic: "PIC UI dan prototype", work: ["UI dan prototype Homepage, Projects, dan Project Detail", "Perbaikan Homepage dan Projects", "Susun ulang konten untuk audiens perusahaan (ID dan EN)", "Requirement modul admin dan uji alur CRUD admin"] },
    { name: "Evan", full: "Evan Octavianus Haryo Handoko", pos: "CTO", role: "Project Manager & Backend Developer", photo: "img/evan.webp",
      focus: "Memimpin jalannya proyek dan membangun sisi server yang andal.",
      sp: ["Project planning", "REST API", "Desain database", "Arsitektur backend"],
      pic: "Project Manager", work: ["Kick-off, notulen, dan pembagian tugas", "Repository, GitHub Project, dan aturan branch/PR", "Uji SUS 5 responden, rekap skor, dan laporan SUS", "Dokumentasi proyek dan persiapan presentasi"] },
    { name: "Vassell", full: "Vassell Enha Atthayya", pos: "COO", role: "Cloud Engineer & UI/UX Designer", photo: "img/vassell.webp",
      focus: "Merancang pengalaman pengguna dan memastikan produk berjalan stabil di cloud.",
      sp: ["UI/UX design", "Prototyping", "Deployment cloud", "CI/CD"],
      pic: "PIC UI dan prototype", work: ["UI dan prototype Team, Member Profile, dan Achievements", "Rancang ulang UI tema terang: token warna, tipografi, komponen dasar", "Modul admin: store konten, halaman Karya, Tim, dan About", "Mode Belajar dan deploy produksi ke Vercel"] },
    { name: "Raka", full: "Raka Rahmatullah Firdaus", pos: "CFO", role: "Quality Assurance & Front-end Developer", photo: "img/raka.webp",
      focus: "Mengubah desain menjadi antarmuka yang rapi dan memastikan semuanya teruji.",
      sp: ["Implementasi front-end", "Quality assurance", "Uji usability (SUS)", "Anggaran proyek"],
      pic: "PIC UI dan prototype", work: ["UI dan prototype About Us", "Migrasi ke Vue 3, Vite, dan Tailwind v4, plus roda karya di Home", "Testing: uji SUS 5 responden, aksesibilitas, dan lintas perangkat", "Perbaikan Achievements dan About, link LinkedIn di Team"] }
  ];

  /* ---------- 01 cover ---------- */
  $("#coverTeam").innerHTML = team.map(m => `<div class="mbr"><img src="${m.photo}" alt="${m.name}"><div><b>${m.name}</b><span>${m.pos} · ${m.role.split(" & ")[0]}</span></div></div>`).join("");
  /* visual hero seperti web Raven (HeroSection.vue): blok biru, langkah kerja, gedung.
     Teks tiap langkah dari raven-web/src/features/services/services.data.js (process). */
  const hv = ["Analysis", "Design", "Development", "Launch"];
  let hvI = 0;
  $("#hvSteps").innerHTML = hv.map((s, i) => `<li><button data-i="${i}" aria-pressed="false">${s}</button></li>`).join("");
  function paintHv() {
    $$("#hvSteps button").forEach((b, i) => { b.classList.toggle("is-on", i === hvI); b.setAttribute("aria-pressed", i === hvI); });
  }
  $$("#hvSteps button").forEach(b => {
    b.addEventListener("click", () => { hvI = +b.dataset.i; paintHv(); });
    b.addEventListener("mouseenter", () => { hvI = +b.dataset.i; paintHv(); });
  });
  Deck.on("cover", { enter() { hvI = 0; paintHv(); } });
  paintHv();

  /* ---------- 02 overview ---------- */
  Deck.on("overview-s", { enter() { setTimeout(() => Deck.count(Deck.slide("overview-s")), 450); } });

  /* ---------- 03 team ---------- */
  $("#tmG").innerHTML = team.map((m, i) => `<button class="mcard" data-i="${i}" aria-pressed="false"><img src="${m.photo}" alt="${m.name}"><div><b>${m.name}</b><span class="pos">${m.pos}</span><span>${m.role}</span></div></button>`).join("");
  function showMember(i) {
    const m = team[i];
    $$(".mcard").forEach((b, k) => { b.classList.toggle("is-on", k === i); b.setAttribute("aria-pressed", k === i); });
    $("#tmD").innerHTML = `<span class="label">${m.full}</span><h3>${m.pos} · ${m.role}</h3><p class="focus">${m.focus}</p>
      <div class="sp">${m.sp.map(s => `<span>${s}</span>`).join("")}</div>
      <div class="resp"><b>${m.pic}:</b> ${m.work.join(", ")}.</div>`;
  }
  $$(".mcard").forEach(b => b.addEventListener("click", () => showMember(+b.dataset.i)));
  Deck.on("tim", { enter() { showMember(0); }, key(e) { const k = +e.key; if (k >= 1 && k <= 4) { showMember(k - 1); return true; } } });

  /* ---------- 05 design tokens + screenshots ---------- */
  const tokens = [
    ["paper", "#faf8f5", "Latar halaman. Hangat, tidak putih menyilaukan, sehingga screenshot karya terlihat menonjol."],
    ["ink", "#0a0a0f", "Teks utama dan tombol gelap. Kontras tinggi di atas paper, lolos WCAG AA."],
    ["brand", "#0a2fd0", "<b>Satu-satunya aksen.</b> Dipakai hanya untuk tombol, tautan, dan penanda aktif, jadi mata langsung tahu apa yang bisa diklik."],
    ["navy", "#07124a", "Latar gelap untuk roda karya dan footer, memberi jeda visual antarbagian."],
    ["muted", "#55555e", "Teks sekunder seperti deskripsi dan keterangan."],
    ["line / soft", "#e5e1d9", "Garis tipis dan panel lembut untuk memisahkan konten tanpa bayangan berat."]
  ];
  $("#tok").innerHTML = tokens.map((t, i) => `<button data-i="${i}"><i style="background:${t[1]}"></i><span><b>${t[0]}</b><small>${t[1]}</small></span></button>`).join("");
  const tokNote = (i) => { $$("#tok button").forEach((b, k) => b.classList.toggle("is-on", k === i)); $("#tokNote").innerHTML = `<b>${tokens[i][0]}:</b> ${tokens[i][2]}`; };
  $$("#tok button").forEach(b => b.addEventListener("click", () => tokNote(+b.dataset.i)));
  /* collage 7 layar: semua tampil sekaligus (aman untuk PDF); klik layar untuk memperbesar saat presentasi langsung */
  const closeZoom = () => { const z = $("#collage figure.zoom"); if (!z) return false; z.classList.remove("zoom"); return true; };
  $$("#collage figure").forEach(f => {
    const toggle = () => { const on = f.classList.contains("zoom"); closeZoom(); if (!on) f.classList.add("zoom"); };
    f.addEventListener("click", toggle);
    f.addEventListener("keydown", (e) => { if (e.key === "Enter") { toggle(); e.preventDefault(); e.stopPropagation(); } });
  });
  Deck.on("desain", { enter() { tokNote(2); closeZoom(); }, leave() { closeZoom(); }, escape() { return closeZoom(); } });

  /* ---------- 06 heuristics ---------- */
  const heur = [
    ["Visibility of system status", "Pengguna selalu tahu apa yang sedang terjadi.", ["Tombol kirim berubah \"Mengirim...\" dan nonaktif", "Teks \"Memuat pesan...\" saat data diambil", "Garis progres scroll di atas halaman", "Penanda menu aktif di navbar"], ["ContactPage", "ScrollProgress", "AppNavbar"]],
    ["Feedback", "Setiap aksi mendapat respons yang jelas.", ["Pesan sukses dengan role=\"status\"", "Pesan gagal dengan role=\"alert\"", "Notifikasi setelah simpan dan hapus di admin"], ["ContactPage", "AdminPage"]],
    ["User control & freedom", "Pengguna bisa memilih dan membatalkan.", ["Ganti bahasa ID/EN kapan saja", "Mode Belajar bisa dinyalakan dan dimatikan", "Menu hamburger bisa ditutup", "Tombol \"Muat ulang\" di tab Pesan"], ["LangSwitch", "LearnToggle", "MessagesAdmin"]],
    ["Error prevention", "Kesalahan dicegah sebelum terjadi.", ["Hapus memakai konfirmasi di tempat", "Karya dan anggota terakhir tidak bisa dihapus", "Field required dan type=\"email\"", "Slug yang salah dialihkan ke /work"], ["Admin", "ContactPage", "router"]],
    ["Error recovery", "Saat gagal, ada jalan keluar.", ["Pesan gagal menawarkan \"Kirim lewat email saja\"", "Sesi kedaluwarsa meminta login ulang", "Tab lama setelah deploy dimuat ulang otomatis"], ["ContactPage", "supabase.js", "router"]],
    ["Consistency & standards", "Hal yang sama terlihat dan bekerja sama.", ["BaseButton, PageHero, Eyebrow dipakai di semua halaman", "Satu set token warna dan satu font", "Pola kartu karya yang sama di Home dan Work"], ["shared/ui", "main.css"]],
    ["Recognition over recall", "Informasi terlihat, tidak perlu diingat.", ["Navigasi utama selalu ada di navbar", "Kartu karya menampilkan sektor, ringkasan, dan anggota", "Label terlihat di setiap field form"], ["AppNavbar", "WorkPage"]],
    ["Aksesibilitas", "Bisa dipakai dengan keyboard dan pembaca layar.", ["Skip link \"Lewati ke konten\"", "Outline fokus global", "alt di semua gambar, kontras AA", "Animasi mati saat prefers-reduced-motion"], ["App.vue", "main.css"]]
  ];
  $("#hxG").innerHTML = heur.map((h, i) => `<button class="hcard" data-i="${i}" aria-pressed="false"><span class="n">${String(i + 1).padStart(2, "0")}</span><b>${h[0]}</b></button>`).join("");
  function showHeur(i) {
    const h = heur[i];
    $$(".hcard").forEach((b, k) => { b.classList.toggle("is-on", k === i); b.setAttribute("aria-pressed", k === i); });
    $("#hxD").innerHTML = `<span class="label">Heuristik ${i + 1} dari ${heur.length}</span><h3>${h[0]}</h3><p class="q">${h[1]}</p>
      <ul>${h[2].map(x => `<li>${esc(x)}</li>`).join("")}</ul><div class="where">${h[3].map(x => `<span class="tag b">${x}</span>`).join("")}</div>`;
  }
  $$(".hcard").forEach(b => b.addEventListener("click", () => showHeur(+b.dataset.i)));
  let hxI = 0;
  Deck.on("heuristik", { enter() { hxI = 0; showHeur(0); },
    key(e) { if (e.key === "ArrowDown") { hxI = (hxI + 1) % heur.length; showHeur(hxI); return true; } if (e.key === "ArrowUp") { hxI = (hxI + heur.length - 1) % heur.length; showHeur(hxI); return true; } } });

  /* ---------- 07 teknologi (versi dari raven-web/package.json; peran dari kode di repo) ---------- */
  const tech = [
    ["UI", "Vue 3", "^3.5.47", "Komponen dan state", "Semua halaman dan komponen ditulis dengan Vue 3 (script setup). Komponen kecil dipakai ulang lewat props dan slot, dan satu store reactive dibaca semua halaman.", ["shared/ui/BaseButton.vue", "shared/composables/useContent.js"], "Reusable component, props, slot, state management"],
    ["Rute", "Vue Router", "^5.6.1", "Navigasi antarhalaman", "Satu baris per halaman, dimuat lazy lewat import(). Guard memastikan slug karya valid dan menunggu data termuat sebelum halaman pertama tampil.", ["router/index.js"], "User flow, route guard, lazy loading"],
    ["Build", "Vite", "^8.4.1", "Dev server dan build", "Menjalankan dev server dan membuat hasil build. Alias @ menunjuk ke src, jadi impor komponen tetap pendek.", ["vite.config.js"], "Struktur proyek terorganisasi"],
    ["Gaya", "Tailwind CSS", "^4.3.5", "Styling dan design tokens", "Warna, font, dan scrollbar didefinisikan sekali sebagai token (paper, ink, brand, navy), lalu dipakai di semua halaman.", ["styles/main.css"], "Konsistensi visual, design tokens"],
    ["Data", "Supabase", "REST API", "Konten, login, pesan, gambar", "Auth, tabel Postgres (site_content, messages, admins), dan Storage dipanggil lewat fetch. Row Level Security membatasi siapa yang boleh menulis.", ["shared/lib/supabase.js", "supabase/schema.sql"], "API integration, loading, error, empty"],
    ["Host", "Vercel", "produksi", "Hosting dan deploy", "Situs live di raven-incorporate.vercel.app. Deploy dari folder raven-web dengan satu perintah, dan SPA rewrite mengarahkan semua URL ke aplikasi.", ["vercel.json"], "Website dapat diakses di browser modern"],
    ["Gerak", "Lenis", "^1.3.30", "Smooth scroll", "Scroll halus di seluruh situs, dimatikan otomatis saat pengguna memilih prefers-reduced-motion.", ["shared/composables/useLenis.js"], "Aksesibilitas dan kontrol pengguna"]
  ];
  $("#tkFlow").innerHTML = ["Pengunjung|browser", "Vue 3 SPA|di Vercel", "Supabase|Auth, database, Storage"].map((x, i) => { const [a, b] = x.split("|"); return `${i ? '<span class="ar2" aria-hidden="true">→</span>' : ""}<div class="hw"><b>${a}</b><span>${b}</span></div>`; }).join("");
  $("#tkList").innerHTML = tech.map((t, i) => `<button data-i="${i}" aria-pressed="false"><span class="id">${t[0]}</span><span class="v">${t[1]} · ${t[3]}</span></button>`).join("");
  let tkSel = 0;
  function showTk() {
    $$("#tkList button").forEach((b, k) => { const on = k === tkSel; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    const t = tech[tkSel];
    $("#tkDet").innerHTML = `<div class="dh"><span class="id">${t[0]}</span><span class="pill-s ok">${t[2]}</span></div><h3>${t[1]}</h3><p class="meta">${t[3]}</p>
      <dl><div><dt>Peran di Raven</dt><dd>${esc(t[4])}</dd></div><div><dt>Bukti di kode</dt><dd class="files">${t[5].map(f => `<code class="ccode">${f}</code>`).join(" ")}</dd></div><div><dt>Materi UI Lanjut</dt><dd>${esc(t[6])}</dd></div></dl>`;
  }
  $$("#tkList button").forEach(b => b.addEventListener("click", () => { tkSel = +b.dataset.i; showTk(); }));
  Deck.on("teknologi", { enter() { tkSel = 0; showTk(); }, key(e) { if (e.key === "ArrowDown") { tkSel = (tkSel + 1) % tech.length; showTk(); return true; } if (e.key === "ArrowUp") { tkSel = (tkSel + tech.length - 1) % tech.length; showTk(); return true; } } });

  /* ---------- 07 architecture tree ---------- */
  const tree = [
    ["features/", 0, "home/ work/ team/ …", "Satu folder per halaman", "Semua yang dipakai satu halaman (halaman, komponen khusus, data teks, gambar) ada di satu folder. Mencari fitur cukup membuka satu tempat.", ["home/", "services/", "work/", "team/", "about/", "contact/", "admin/"]],
    ["home/", 1, "URL /", "Beranda", "HomePage.vue menyusun bagian-bagian halaman sebagai komponen terpisah.", ["HeroSection", "StatsRow", "ServicesWorks", "ProjectsArc", "WhyRaven", "TeamTeaser"]],
    ["work/", 1, "/work, /work/:slug", "Karya dan detail", "Daftar karya dan halaman detail dibaca dari store content, sehingga karya baru dari admin langsung muncul.", ["WorkPage", "ProjectDetailPage", "projects.data.js", "images/<slug>/"]],
    ["admin/", 1, "URL /admin", "Modul admin", "Form dipecah menjadi komponen kecil yang dipakai ulang di form karya, anggota, dan About.", ["ProjectsAdmin", "ProjectForm", "TeamAdmin", "MemberForm", "AboutAdmin", "MessagesAdmin", "BiField", "ImageField", "RepeatList"]],
    ["shared/", 0, "dipakai banyak halaman", "Komponen bersama", "Apa pun yang dipakai lebih dari satu halaman dipindah ke shared/ dan diimpor lewat alias @.", ["layout/", "ui/", "sections/", "composables/", "lib/", "data/"]],
    ["ui/", 1, "8 komponen", "Komponen dasar", "Komponen kecil yang menerima props dan slot. Tampilannya konsisten di semua halaman.", ["BaseButton", "BaseWordmark", "Eyebrow", "PageHero", "SocialLink", "LangSwitch", "LearnToggle", "LearnTooltip"]],
    ["layout/ · sections/", 1, "kerangka halaman", "Layout dan section", "Navbar, footer, dan blok besar yang muncul berulang di akhir halaman.", ["AppNavbar", "AppFooter", "ScrollProgress", "CtaBand", "ProcessSteps"]],
    ["composables/", 1, "logika & state", "Composables", "Logika dan state yang dibagi antar komponen: konten, bahasa, animasi, dan Mode Belajar.", ["useContent", "useLang", "useLearn", "useReveal", "useParallax", "useLenis"]],
    ["lib/", 1, "supabase.js", "Klien API", "Satu modul untuk Auth, database, dan Storage Supabase berbasis fetch.", ["signIn", "signOut", "db.select", "db.insert", "db.upsert", "db.remove", "uploadImage"]]
  ];
  $("#tree").innerHTML = `<div class="root">raven-web/src/</div>` + tree.map((t, i) => `<button class="l${t[1]}" data-i="${i}"><svg class="ic fold"><use href="#i-folder"/></svg>${t[0]}<small>${t[2]}</small></button>`).join("");
  function showTree(i) {
    const t = tree[i];
    $$("#tree button").forEach((b, k) => b.classList.toggle("is-on", k === i));
    $("#arD").innerHTML = `<span class="label">src/${i === 0 || i === 4 ? "" : (i < 4 ? "features/" : "shared/")}${t[0]}</span><h3>${t[3]}</h3><p>${t[4]}</p><div class="comps">${t[5].map(c => `<span>${esc(c)}</span>`).join("")}</div>`;
  }
  $$("#tree button").forEach(b => b.addEventListener("click", () => showTree(+b.dataset.i)));
  let trI = 0;
  Deck.on("arsitektur", { enter() { trI = 0; showTree(0); },
    key(e) { if (e.key === "ArrowDown") { trI = (trI + 1) % tree.length; showTree(trI); return true; } if (e.key === "ArrowUp") { trI = (trI + tree.length - 1) % tree.length; showTree(trI); return true; } } });

  /* ---------- 08 BaseButton playground ---------- */
  const pg = { to: "to", variant: "primary", arrow: "0" };
  function paintPg() {
    const attr = pg.to === "to" ? `\n  <span class="k">to</span>=<span class="s">"/work"</span>` : pg.to === "href" ? `\n  <span class="k">href</span>=<span class="s">"https://github.com/…"</span>` : "";
    const v = pg.variant !== "primary" ? `\n  <span class="k">variant</span>=<span class="s">"${pg.variant}"</span>` : "";
    const a = pg.arrow === "1" ? `\n  <span class="k">arrow</span>` : "";
    const label = pg.to === "href" ? "Lihat kode" : pg.to === "none" ? "Simpan" : "Lihat karya";
    $("#pgCode").innerHTML = `<span class="c">&lt;!-- pemakaian di halaman --&gt;</span>\n&lt;<span class="k">BaseButton</span>${attr}${v}${a}&gt;\n  ${label}\n&lt;/<span class="k">BaseButton</span>&gt;`;
    const b = $("#pgBtn"); b.className = "rb " + pg.variant; b.textContent = label + (pg.arrow === "1" ? "  ↗" : "");
    $("#pgTag").textContent = pg.to === "to" ? "<RouterLink to=\"/work\">" : pg.to === "href" ? "<a href=\"…\">" : "<button>";
  }
  const pgTo = Deck.seg($("#pgTo"), (v) => { pg.to = v; paintPg(); });
  const pgVar = Deck.seg($("#pgVar"), (v) => { pg.variant = v; paintPg(); });
  const pgArr = Deck.seg($("#pgArr"), (v) => { pg.arrow = v; paintPg(); });
  Deck.on("reusable", { enter() { Object.assign(pg, { to: "to", variant: "primary", arrow: "0" }); pgTo("to"); pgVar("primary"); pgArr("0"); paintPg(); } });

  /* ---------- 09 user flow ---------- */
  const flow = [
    ["home", "Home", "/", "Kesan pertama", "Pengunjung melihat identitas Raven, layanan, dan roda karya pilihan.", ["HeroSection", "ServicesWorks", "ProjectsArc"], "Klik \"Lihat karya\" atau menu Work.", "Navbar selalu ada untuk kembali ke mana pun."],
    ["grid", "Work", "/work", "Daftar karya", "Kartu karya menampilkan sektor, ringkasan, hasil, dan foto anggota yang terlibat.", ["PageHero", "kartu karya (v-for)", "CtaBand"], "Klik salah satu kartu karya.", "Data dari store content, ikut berubah kalau admin mengedit."],
    ["file", "Project Detail", "/work/:slug", "Bukti dan kontribusi", "Latar belakang, masalah, fitur, teknologi, screenshot, dan pembagian peran anggota.", ["ProjectDetailPage", "SocialLink"], "Klik nama anggota atau tautan Team.", "Slug tidak dikenal dialihkan ke /work oleh router guard."],
    ["user", "Team", "/team", "Kenal orangnya", "Profil tiap anggota: jabatan, peran, keahlian, dan tautan LinkedIn atau portfolio.", ["PageHero", "SocialLink"], "Klik \"Hubungi kami\" di CtaBand.", "Foto dan keahlian dari team.data.js atau Supabase."],
    ["mail", "Contact", "/contact", "Menghubungi tim", "Form singkat: nama, email, kebutuhan, dan pesan. Tersimpan ke tabel messages.", ["ContactPage", "form v-model"], "Pesan terkirim, admin membacanya di /admin.", "Gagal kirim, ada jalur cadangan lewat email."]
  ];
  $("#flN").innerHTML = flow.map((f, i) => `<div class="fnode" data-i="${i}" role="button" tabindex="0" aria-label="${f[1]}">${IC(f[0])}<b>${f[1]}</b><small>${f[2]}</small></div>`).join("");
  $$(".fnode").forEach(n => n.addEventListener("click", () => Deck.setStep(+n.dataset.i)));
  Deck.on("flow", { step(n) {
    $$(".fnode").forEach((el, k) => { el.classList.toggle("is-on", k === n); el.classList.toggle("is-done", k < n); });
    const f = flow[n];
    $("#flD").innerHTML = `<div class="card"><span class="label">Langkah ${n + 1} · ${f[2]}</span><h3>${f[3]}</h3><p>${f[4]}</p></div>
      <div class="card"><span class="label">Komponen yang tampil</span><div class="comps">${f[5].map(c => `<span>${esc(c)}</span>`).join("")}</div><p>${f[7]}</p></div>
      <div class="card"><span class="label">Langkah berikutnya</span><h3>${f[6]}</h3></div>`;
  } });

  /* ---------- 10 state demo ---------- */
  let st = "idle", lang = "id", stTimer = null;
  const sendLabel = { id: { idle: "Kirim pesan", sending: "Mengirim...", sent: "Kirim pesan", failed: "Kirim pesan" }, en: { idle: "Send message", sending: "Sending...", sent: "Send message", failed: "Send message" } };
  function paintSt() {
    $("#mock").dataset.st = st;
    $$("#smSvg .nd").forEach(g => g.classList.toggle("on", g.dataset.n === st));
    $("#roSt").textContent = `'${st}'`; $("#roLang").textContent = `'${lang}'`; $("#roDis").textContent = String(st === "sending");
    $$("#mock [data-id]").forEach(el => (el.textContent = el.dataset[lang]));
    $("#mSend").textContent = sendLabel[lang][st];
    $("#stOk").disabled = $("#stBad").disabled = st === "sending";
  }
  const run = (ok) => { if (st === "sending") return; st = "sending"; paintSt(); clearTimeout(stTimer); stTimer = setTimeout(() => { st = ok ? "sent" : "failed"; paintSt(); }, Deck.reduced() ? 300 : 1400); };
  $("#stOk").addEventListener("click", () => run(true));
  $("#stBad").addEventListener("click", () => run(false));
  $("#stReset").addEventListener("click", () => { clearTimeout(stTimer); st = "idle"; paintSt(); });
  const setLang = Deck.seg($("#mLang"), (v) => { lang = v; paintSt(); });
  Deck.on("state", { enter() { clearTimeout(stTimer); st = "idle"; lang = "id"; setLang("id"); paintSt(); }, leave() { clearTimeout(stTimer); } });

  /* ---------- 11 API simulator ---------- */
  const H = "https://&lt;project&gt;.supabase.co";
  const api = [
    { m: "GET", p: "/rest/v1/site_content?id=eq.site&select=data,updated_at", code: "200 OK",
      req: `<span class="k">GET</span> ${H}/rest/v1/site_content\n    ?id=eq.site&select=data,updated_at\n<span class="c">apikey: &lt;publishable key&gt;</span>\n\n<span class="c">// useContent.js · db.select('site_content', …)</span>`,
      res: `[{\n  <span class="s">"data"</span>: {\n    <span class="s">"projects"</span>: [ { <span class="s">"slug"</span>: <span class="s">"pharvia"</span>, <span class="s">"name"</span>: <span class="s">"PHARVIA"</span>, … } ],\n    <span class="s">"team"</span>: [ { <span class="s">"name"</span>: <span class="s">"Rizky"</span>, <span class="s">"position"</span>: <span class="s">"CEO"</span>, … } ],\n    <span class="s">"about"</span>: { … }\n  },\n  <span class="s">"updated_at"</span>: <span class="s">"2026-12-…"</span>\n}]\n\n<span class="c">// → replaceAll(row.data), semua halaman ikut berubah</span>` },
    { m: "POST", p: "/rest/v1/messages", code: "201 Created",
      req: `<span class="k">POST</span> ${H}/rest/v1/messages\n<span class="c">apikey: &lt;publishable key&gt;</span>\n<span class="c">Prefer: return=minimal</span>\n\n{ <span class="s">"name"</span>: <span class="s">"PT Contoh"</span>, <span class="s">"email"</span>: <span class="s">"halo@contoh.id"</span>,\n  <span class="s">"type"</span>: <span class="s">"Website / company profile"</span>,\n  <span class="s">"message"</span>: <span class="s">"Kami butuh website…"</span> }`,
      res: `<span class="c">(body kosong karena return=minimal)</span>\n\n<span class="c">// ContactPage.vue</span>\nstate.value = <span class="s">'sent'</span>\n<span class="c">// form dikosongkan, pesan sukses tampil</span>` },
    { m: "GET", p: "/rest/v1/messages?select=*&order=created_at.desc", code: "200 OK",
      req: `<span class="k">GET</span> ${H}/rest/v1/messages\n    ?select=*&order=created_at.desc\n<span class="c">apikey: &lt;publishable key&gt;</span>\n<span class="c">Authorization: Bearer &lt;token admin&gt;</span>\n\n<span class="c">// MessagesAdmin.vue · hanya admin (RLS)</span>`,
      res: `[\n  { <span class="s">"id"</span>: 12, <span class="s">"name"</span>: <span class="s">"PT Contoh"</span>,\n    <span class="s">"email"</span>: <span class="s">"halo@contoh.id"</span>,\n    <span class="s">"type"</span>: <span class="s">"Website / company profile"</span>,\n    <span class="s">"message"</span>: <span class="s">"Kami butuh website…"</span>,\n    <span class="s">"created_at"</span>: <span class="s">"2026-12-…"</span> }\n]\n\n<span class="c">// [] → "Belum ada pesan masuk."</span>` },
    { m: "POST", p: "/auth/v1/token?grant_type=password", code: "200 OK",
      req: `<span class="k">POST</span> ${H}/auth/v1/token\n    ?grant_type=password\n<span class="c">apikey: &lt;publishable key&gt;</span>\n\n{ <span class="s">"email"</span>: <span class="s">"admin@…"</span>, <span class="s">"password"</span>: <span class="s">"••••••••"</span> }`,
      res: `{\n  <span class="s">"access_token"</span>: <span class="s">"eyJ…"</span>,\n  <span class="s">"refresh_token"</span>: <span class="s">"…"</span>,\n  <span class="s">"expires_in"</span>: 3600,\n  <span class="s">"user"</span>: { <span class="s">"id"</span>: <span class="s">"…"</span>, <span class="s">"email"</span>: <span class="s">"admin@…"</span> }\n}\n\n<span class="c">// setSession() → auth.user terisi → panel admin tampil</span>` }
  ];
  let apiI = 0, apiT = null;
  function paintApi(sent) {
    const a = api[apiI];
    $("#apiM").textContent = a.m; $("#apiP").textContent = a.p.replace(/\?.*/, "");
    $("#apiReq").innerHTML = a.req;
    const c = $("#apiCode"), lat = $("#apiLat");
    if (!sent) { c.className = "code-pill wait"; c.textContent = "menunggu"; lat.style.transition = "none"; lat.style.width = "0"; $("#apiRes").innerHTML = `<span class="c">// Tekan "Kirim request"</span>`; return; }
    c.className = "code-pill wait"; c.textContent = "loading…"; $("#apiRes").innerHTML = `<span class="c">// menunggu respons server…</span>`;
    lat.style.transition = "none"; lat.style.width = "0"; void lat.offsetWidth;
    lat.style.transition = "width .9s linear"; lat.style.width = "100%";
    clearTimeout(apiT); apiT = setTimeout(() => { c.className = "code-pill ok"; c.textContent = a.code; $("#apiRes").innerHTML = a.res; }, Deck.reduced() ? 100 : 900);
  }
  const apiSeg = Deck.seg($("#apiSeg"), (v) => { apiI = +v; clearTimeout(apiT); paintApi(false); });
  $("#apiGo").addEventListener("click", () => paintApi(true));
  Deck.on("api", { enter() { apiI = 0; apiSeg("0"); paintApi(false); }, leave() { clearTimeout(apiT); } });

  /* ---------- 12 loading / error / empty ---------- */
  const leLine = { load: "leL1", err: "leL2", empty: "leL3", data: "leL4" };
  const leSet = Deck.seg($("#leSeg"), (v) => paintLe(v));
  function paintLe(v) {
    $$("#leView > *").forEach(el => el.classList.toggle("on", el.dataset.v === v));
    Object.entries(leLine).forEach(([k, id]) => $("#" + id).classList.toggle("h", k === v));
    $("#leReload").disabled = v === "load";
  }
  $("#leReload").addEventListener("click", () => { leSet("load"); paintLe("load"); });
  Deck.on("keadaan", { enter() { leSet("load"); paintLe("load"); } });

  /* ---------- 13a strategi pengujian (dihitung dari js/testdata.js) ---------- */
  (() => {
    const T0 = window.TESTS || [];
    const nMod = new Set(T0.map(t => t.mod)).size;
    const pri = ["Tinggi", "Sedang", "Rendah"].map(p => [p, T0.filter(t => t.pri === p).length]);
    const how = { selenium: T0.filter(t => t.how === "selenium").length, mock: T0.filter(t => t.how === "mock").length, prod: T0.filter(t => t.how === "prod").length, backend: T0.filter(t => t.how === "backend").length };
    $("#sgCards").innerHTML = `
      <div class="card sgc"><span class="label">Pendekatan</span><h3>Fungsional, per variabel</h3><p>Tiap variabel dibagi menjadi kelas <b>valid (V)</b> dan <b>tidak valid (I)</b>, lalu satu test case dibuat untuk tiap kelas.</p></div>
      <div class="card sgc"><span class="label">Cakupan</span><div class="big">${T0.length}</div><p>test case di ${nMod} modul: Contact, Admin (login, karya, anggota, unggah gambar, import JSON), Rute, dan Bahasa.</p></div>
      <div class="card sgc"><span class="label">Prioritas</span><div class="pbar">${pri.map(([p, n]) => `<div><b>${n}</b><span>${p}</span></div>`).join("")}</div><p>Prioritas Tinggi diberikan pada alur yang paling berisiko jika gagal.</p></div>
      <div class="card sgc"><span class="label">Cara menjalankan</span><ul><li><b>${how.selenium}</b> Selenium di localhost</li><li><b>${how.mock}</b> Selenium dengan mock Supabase</li><li><b>${how.prod}</b> langsung di production</li><li><b>${how.backend}</b> menunggu backend nyata</li></ul></div>
      <div class="card sgc sgw"><span class="label">Batasan yang jelas</span><p>Ini pengujian fungsi pada tingkat antarmuka, bukan unit test per fungsi. Test case yang memakai mock hanya membuktikan perilaku frontend, bukan backend.</p></div>`;
    const groups = [
      ["Email (Contact)", ["CON-01", "CON-04", "CON-05", "CON-06"]],
      ["Slug (form karya)", ["ADK-06", "ADK-03", "ADK-04", "ADK-05"]],
      ["Live URL (form karya)", ["ADK-09", "ADK-10", "ADK-11"]],
      ["Gambar (unggah)", ["IMG-01", "IMG-02", "IMG-03"]]
    ];
    $("#sgSeg").innerHTML = groups.map((g, i) => `<button data-i="${i}"${i ? "" : ' class="is-on"'}>${g[0]}</button>`).join("");
    const stk = { "Lulus": "ok", "Gagal": "bad", "Belum diuji": "wait" };
    let gi = 0;
    function showSg() {
      $$("#sgSeg button").forEach((b, k) => { b.classList.toggle("is-on", k === gi); b.setAttribute("aria-pressed", k === gi); });
      const rows = groups[gi][1].map(id => T0.find(t => t.id === id)).filter(Boolean);
      $("#sgTbl").innerHTML = `<div class="sgr hd"><span>Kelas</span><span>Data uji</span><span>Hasil diharapkan</span><span>Status</span></div>` +
        rows.map(t => `<div class="sgr"><span class="k ${t.kls[0] === "V" ? "v" : "i"}">${t.kls}</span><span>${esc(t.var)}</span><span class="e">${esc(t.exp)}</span><span><i class="pill-s ${stk[t.st]}">${t.st}</i></span></div>`).join("");
    }
    $$("#sgSeg button").forEach(b => b.addEventListener("click", () => { gi = +b.dataset.i; showSg(); }));
    Deck.on("strategi", { enter() { gi = 0; showSg(); } });
  })();

  /* ---------- 13 hasil pengujian (data: js/testdata.js, dari Test_case_Raven_hasil_lengkap.xlsx) ---------- */
  const T = window.TESTS || [];
  const stKey = { "Lulus": "ok", "Gagal": "bad", "Belum diuji": "wait" };
  const howLabel = { selenium: "Selenium · localhost", mock: "Selenium · mock Supabase", backend: "Butuh backend nyata", prod: "Production" };
  const count = (list, s) => list.filter(t => t.st === s).length;
  const mods = [...new Set(T.map(t => t.mod))];
  const C2 = 2 * Math.PI * 100; $("#rsRing").style.strokeDasharray = C2;
  const okN = count(T, "Lulus");
  $("#rsPct").textContent = `${Math.round(okN / T.length * 100)}%`;
  $("#rsOk").textContent = okN; $("#rsBad").textContent = count(T, "Gagal"); $("#rsWait").textContent = count(T, "Belum diuji");
  $("#rsRing").style.strokeDashoffset = C2 * (1 - okN / T.length);
  $("#testing .title").innerHTML = `${T.length} test case, <em>${okN} lulus.</em>`;
  $("#rsMods").innerHTML = [["Semua modul", T], ...mods.map(m => [m, T.filter(t => t.mod === m)])].map(([m, l], i) => {
    const o = count(l, "Lulus"), b = count(l, "Gagal"), w = count(l, "Belum diuji");
    return `<button data-m="${i ? esc(m) : ""}" aria-pressed="false"><span class="mn">${esc(m)}</span><span class="mb"><i class="ok" style="flex:${o}"></i><i class="bad" style="flex:${b}"></i><i class="wait" style="flex:${w}"></i></span><span class="mc">${o}/${l.length}</span></button>`;
  }).join("");
  let rsMod = "", rsFil = "", rsSel = null;
  $("#rsF").innerHTML = [["", "Semua"], ["Lulus", "Lulus"], ["Gagal", "Gagal"], ["Belum diuji", "Belum"]].map(f => `<button data-f="${f[0]}" aria-pressed="false">${f[1]}</button>`).join("");
  function paintRs() {
    $$("#rsMods button").forEach(b => { const on = b.dataset.m === rsMod; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    $$("#rsF button").forEach(b => { const on = b.dataset.f === rsFil; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    const list = T.filter(t => (!rsMod || t.mod === rsMod) && (!rsFil || t.st === rsFil));
    $("#rsLt").textContent = `${rsMod || "Semua modul"} · ${list.length} test case`;
    $("#rsRows").innerHTML = list.length ? list.map(t => `<button class="trow" data-id="${t.id}" aria-pressed="false"><span class="d ${stKey[t.st]}"></span><span class="id">${t.id}</span><span class="v">${esc(t.var)}</span></button>`).join("") : `<p class="rs-none">Tidak ada test case dengan filter ini.</p>`;
    $$("#rsRows .trow").forEach(r => r.addEventListener("click", () => selectRs(r.dataset.id)));
    if (!list.some(t => t.id === rsSel)) rsSel = list.length ? list[0].id : null;
    showRs();
  }
  function selectRs(id) { rsSel = id; showRs(); }
  function showRs() {
    $$("#rsRows .trow").forEach(r => { const on = r.dataset.id === rsSel; r.classList.toggle("is-on", on); r.setAttribute("aria-pressed", on); });
    const t = T.find(x => x.id === rsSel);
    $("#rsDet").innerHTML = t ? `<div class="dh"><span class="id">${t.id}</span><span class="pill-s ${stKey[t.st]}">${t.st}</span></div>
      <h3>${esc(t.var)}</h3>
      <p class="meta">${esc(t.mod)} · prioritas ${t.pri} · kelas ${t.kls}</p>
      <dl><div><dt>Data uji dan langkah</dt><dd>${esc(t.step)}</dd></div><div><dt>Hasil diharapkan${t.rev ? " (direvisi)" : ""}</dt><dd>${esc(t.exp)}</dd></div>${t.rev ? `<div class="rv"><dt>Harapan awal, 22 Des 2026 direvisi</dt><dd>${esc(t.rev)}</dd></div>` : ""}<div><dt>Hasil aktual (uji ${t.date || "16 Des 2026"})</dt><dd>${esc(t.act)}</dd></div>${t.fix ? `<div class="fx"><dt>Perbaikan kode, 22 Des 2026</dt><dd>${esc(t.fix)}</dd></div>` : ""}</dl>
      <span class="how ${t.how}">${howLabel[t.how]}</span>` : `<p class="rs-none">Pilih test case di sebelah kiri.</p>`;
  }
  $$("#rsMods button").forEach(b => b.addEventListener("click", () => { rsMod = b.dataset.m; paintRs(); }));
  $$("#rsF button").forEach(b => b.addEventListener("click", () => { rsFil = b.dataset.f; paintRs(); }));
  Deck.on("testing", { enter() { rsMod = ""; rsFil = ""; rsSel = null; paintRs(); } });

  /* ---------- 13b temuan dan tindak lanjut (analisis atas hasil uji dan kode ProjectForm, MemberForm, ImageField) ---------- */
  const fx = {
    "ADK-02": ["Pesan khusus tidak tampil; yang muncul validasi bawaan browser.", "Kolom Nama diberi atribut required, jadi browser menolak lebih dulu dan pesan \"Nama dan slug wajib diisi.\" di ProjectForm tidak sempat tampil. Tidak ada data kosong yang diterima.", "Pilih satu: samakan harapan test dengan perilaku sekarang (validasi browser), atau tambahkan novalidate agar pesan Raven yang tampil."],
    "ADK-03": ["Sama dengan ADK-02, untuk kolom Slug.", "Kolom Slug juga required, sehingga validasi browser menolak lebih dulu dan pesan khusus tidak tampil.", "Ikuti keputusan yang sama dengan ADK-02 supaya perilakunya seragam."],
    "ADK-07": ["Pesan \"Gambar cover wajib diisi.\" tidak tampil.", "Kolom cover memakai required, jadi yang tampil validasi bawaan browser. Penolakannya tetap terjadi.", "Ikuti keputusan yang sama dengan ADK-02."],
    "ADT-02": ["Pesan \"Nama wajib diisi.\" tidak tampil di form anggota.", "MemberForm punya pesan khusus, tetapi kolom Nama required sehingga validasi browser lebih dulu.", "Ikuti keputusan yang sama dengan ADK-02, sekalian untuk MemberForm."],
    "IMG-03": ["File 3 MB ditolak, tetapi teksnya \"File terlalu besar\", bukan \"Maks 2048 KB\".", "Penolakan di sisi klien bekerja (0 upload). Tulisan \"Maks 2048 KB\" sudah ada, tetapi sebagai keterangan di samping tombol, bukan pesan galat.", "Ubah pesan galat menjadi \"File terlalu besar, maks 2048 KB\", atau ubah harapan test. Perubahannya satu kalimat di ImageField."],
    "CON-03": ["Nama hanya spasi: belum bisa dibuktikan.", "Penolakan bergantung pada constraint tabel messages di database (schema.sql), bukan pada form. Perlu Supabase nyata.", "Uji di project Supabase staging dengan constraint terpasang."],
    "ADL-07": ["Akun non-admin menyimpan karya: belum diuji.", "Penolakannya dilakukan Row Level Security lewat fungsi is_admin() di database. Perlu akun non-admin nyata.", "Buat satu akun uji non-admin di Supabase, lalu coba simpan."],
    "IMG-02": ["Unggah PDF: belum diuji, dan form tidak punya cek tipe di JavaScript.", "ImageField hanya memakai accept pada pemilih file, yang bisa dilewati. Penjaga sesungguhnya adalah allowed_mime_types pada bucket raven-images.", "Uji unggahan PDF ke bucket nyata. Opsional: tambahkan cek tipe di ImageField agar galat muncul lebih cepat."],
    "IMG-04": ["Unggah tanpa login: belum diuji.", "Dijaga oleh policy Storage (hanya admin). Perlu pemanggilan langsung ke bucket tanpa token.", "Kirim request tanpa token ke bucket raven-images dan pastikan ditolak."]
  };
  const open = T.filter(t => t.st !== "Lulus").sort((a, b) => (a.st === "Gagal" ? 0 : 1) - (b.st === "Gagal" ? 0 : 1));
  $("#temuan .title").innerHTML = count(T, "Gagal") ? `${open.length} hal yang <em>belum lulus.</em>` : `${open.length} hal yang <em>belum diuji.</em>`;
  const revised = T.filter(t => t.rev && !t.fix), fixed = T.filter(t => t.fix);
  $("#tfRev").innerHTML = `<b>${revised.length} lulus setelah harapannya direvisi (22 Des 2026)</b>
    <p>${revised.map(t => t.id).join(", ")}: kolom wajib diisi ditolak oleh validasi bawaan browser, jadi pesan khusus Raven tidak sempat tampil. Hasil aktualnya tidak diubah dan tidak diuji ulang; yang disesuaikan hanya kolom harapan.</p>
    ${fixed.length ? `<b class="b2">${fixed.length} lulus setelah kodenya diperbaiki (22 Des 2026)</b><p>${fixed.map(t => t.id).join(", ")}: pesan error unggah gambar besar kini menyebut batasnya ("File terlalu besar, maks 2048 KB"). Satu baris di ImageField.vue, diverifikasi ulang manual di browser (mode lokal, batas 400 KB). Belum dijalankan ulang lewat Selenium dengan mock Supabase.</p>` : ""}`;
  const hw = ["selenium", "mock", "prod", "backend"].map(k => [k, T.filter(t => t.how === k).length]);
  $("#tfHow").innerHTML = hw.map(([k, n]) => `<div class="hw ${k}"><b>${n}</b><span>${howLabel[k]}</span></div>`).join("");
  $("#tfList").innerHTML = open.map(t => `<button data-id="${t.id}" aria-pressed="false"><span class="d ${stKey[t.st]}"></span><span class="id">${t.id}</span><span class="v">${esc(fx[t.id] ? fx[t.id][0] : t.var)}</span></button>`).join("");
  let tfSel = open[0] && open[0].id;
  function showTf() {
    $$("#tfList button").forEach(b => { const on = b.dataset.id === tfSel; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    const t = T.find(x => x.id === tfSel), f = fx[tfSel];
    if (!t || !f) return;
    $("#tfDet").innerHTML = `<div class="dh"><span class="id">${t.id}</span><span class="pill-s ${stKey[t.st]}">${t.st}</span></div><h3>${esc(t.var)}</h3><p class="meta">${esc(t.mod)} · prioritas ${t.pri}</p>
      <dl><div><dt>Yang terjadi</dt><dd>${esc(f[1])}</dd></div><div><dt>Harapan test</dt><dd>${esc(t.exp)}</dd></div><div><dt>Tindak lanjut (usulan)</dt><dd>${esc(f[2])}</dd></div></dl>`;
  }
  $$("#tfList button").forEach(b => b.addEventListener("click", () => { tfSel = b.dataset.id; showTf(); }));
  Deck.on("temuan", { enter() { tfSel = open[0] && open[0].id; showTf(); } });

  /* ---------- 16b uji perangkat, aksesibilitas, SUS (sumber: komentar dan status di Jira RVN-71..77, 84, 97, 100, 109) ---------- */
  const uxTabs = [
    ["Lintas perangkat", "Diuji di production pada 375, 768, 1024, dan 1280 px (Jira RVN-97, 9 Des 2026).", [
      ["375 px", "ok", "Lolos", "Semua halaman tanpa scroll horizontal."],
      ["768 px", "wait", "Temuan, diperbaiki", "Menu navbar lengkap tidak muat sehingga tombol Start a Project keluar layar di semua halaman. Perbaikan: menu lengkap muncul mulai 1024 px, di bawahnya memakai menu hamburger."],
      ["1024 px", "ok", "Lolos", "Semua halaman tanpa scroll horizontal."],
      ["1280 px", "ok", "Lolos", "Semua halaman tanpa scroll horizontal."]
    ]],
    ["Aksesibilitas", "Diuji di 8 halaman dengan keyboard saja, pembaca struktur halaman, dan pengecekan kontras (Jira RVN-109, 9 Des 2026).", [
      ["Struktur", "ok", "Lolos", "Semua gambar punya alt, semua tombol dan link punya nama, field form berlabel, satu h1 per halaman dengan urutan heading benar, dan atribut lang."],
      ["Fokus keyboard", "ok", "Lolos", "Outline fokus global terlihat di semua halaman."],
      ["Kontras", "wait", "Temuan, diperbaiki", "Teks utama lolos WCAG AA. Teks sky di atas biru brand hanya 3.8:1 (gagal untuk teks kecil), diganti putih 80% (6.2:1)."],
      ["Perbaikan lain", "ok", "Dikerjakan", "Skip link \"Lewati ke konten\", outline fokus putih di CTA biru, Lenis mati saat prefers-reduced-motion, serta nama aksesibel untuk field dua bahasa dan URL gambar di admin."]
    ]],
    ["Kuesioner SUS", "Status tugas di board Jira RVN per 27 Des 2026. Skor rata-rata dan temuan per halaman dirangkum di RVN-76 dan laporan RVN-84.", [
      ["Responden", "ok", "Selesai", "20 responden: Evan, Rizky, Vassell, dan Raka masing-masing 5 (RVN-72 sampai RVN-75)."],
      ["Instrumen", "ok", "Selesai", "Persiapan instrumen dan koordinasi uji SUS (RVN-71)."],
      ["Rekap dan evaluasi", "ok", "Selesai", "Rekap skor SUS, asistensi, dan evaluasi hasil; daftar perbaikan per PIC disepakati (RVN-76, RVN-77, RVN-78)."],
      ["Laporan", "ok", "Selesai", "Laporan hasil SUS dan perbaikan (RVN-84), serta rekap dan analisis kuesioner kelayakan fitur web versi agency (RVN-100)."]
    ]]
  ];
  $("#uxSeg").innerHTML = uxTabs.map((t, i) => `<button data-i="${i}"${i ? "" : ' class="is-on"'}>${t[0]}</button>`).join("");
  let uxI = 0;
  function showUx() {
    $$("#uxSeg button").forEach((b, k) => { b.classList.toggle("is-on", k === uxI); b.setAttribute("aria-pressed", k === uxI); });
    const t = uxTabs[uxI];
    $("#uxBody").innerHTML = `<p class="ux-intro">${esc(t[1])}</p>` + t[2].map(r => `<div class="uxr"><b>${esc(r[0])}</b><span class="pill-s ${r[1]}">${esc(r[2])}</span><span class="t">${esc(r[3])}</span></div>`).join("");
  }
  $$("#uxSeg button").forEach(b => b.addEventListener("click", () => { uxI = +b.dataset.i; showUx(); }));
  Deck.on("uji-lain", { enter() { uxI = 0; showUx(); }, key(e) { if (e.key === "ArrowDown") { uxI = (uxI + 1) % uxTabs.length; showUx(); return true; } if (e.key === "ArrowUp") { uxI = (uxI + uxTabs.length - 1) % uxTabs.length; showUx(); return true; } } });

  /* ---------- 14 sprint ---------- */
  const sprints = [
    ["Sprint 1 · 5–12 Nov", "Desain UI seluruh halaman selesai dan tervalidasi.", "M1: struktur utama dan alur halaman tervalidasi"],
    ["Sprint 2 · 13–18 Nov", "Prototype dapat dinavigasi dan mulai dievaluasi lewat kuesioner (total 20 responden).", "M2: fitur dan konten utama terintegrasi"],
    ["Sprint 3 · 19–26 Nov", "Migrasi Vue + Tailwind dan perbaikan di-carry over ke Sprint 4.", "M3: carry over ke Sprint 4"],
    ["Sprint 4 · 9–16 Des", "Migrasi Vue, modul admin, data rapi, evaluasi dan dokumentasi akhir.", "M4: modul admin, kuesioner, laporan akhir"]
  ];
  /* detail per sprint, dari README (Sprint + Jadwal koordinasi) */
  const spInfo = [
    [["Milestone due", "12 Nov"], ["Review", "Weekly meeting Kamis 12 Nov"], ["Hasil", "Desain UI semua halaman"]],
    [["Milestone due", "18 Nov"], ["Status update #1", "18 Nov"], ["Review", "Weekly meeting Kamis 19 Nov"], ["Hasil", "Prototype dapat dinavigasi, evaluasi kuesioner"]],
    [["Milestone due", "26 Nov"], ["Status update #2", "25 Nov"], ["Review", "Weekly meeting Kamis 26 Nov"], ["Hasil", "Pekerjaan di-carry over ke Sprint 4"]],
    [["Milestone due", "16 Des"], ["Hasil", "Website Vue + Tailwind, modul admin, kuesioner, laporan akhir"]]
  ];
  $("#tl").insertAdjacentHTML("beforeend", sprints.map((s, i) => `<button class="card spc" data-i="${i}"><span class="label">${s[0]}</span><h3>${s[1]}</h3><span class="ms">${s[2]}</span></button>`).join(""));
  $$(".spc").forEach(c => c.addEventListener("click", () => Deck.setStep(+c.dataset.i)));
  Deck.on("sprint", { step(n) {
    $$(".spc").forEach((c, k) => { c.classList.toggle("is-on", k === n); c.classList.toggle("is-done", k < n); c.setAttribute("aria-pressed", k === n); });
    /* garis biru berhenti tepat di titik sprint aktif (titik ada 39px dari kiri kartu) */
    const c = $$(".spc")[n]; $("#tlF").style.width = `${c.offsetLeft + 39}px`;
    $("#spD").innerHTML = `<span class="label">Detail ${sprints[n][0].split(" · ")[0]}</span><h3>${sprints[n][0].split(" · ")[1]}</h3>
      <dl>${spInfo[n].map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}</dl>
      <p class="rit"><b>Ritme tetap:</b> check-in chat minimal 2 kali seminggu, review dan retrospective di akhir tiap sprint.</p>`;
  } });

  /* alur kerja: satu contoh tugas bergerak dari Issue sampai Done */
  const wf = [
    ["Issue", "Todo", "Catat pekerjaan sebagai issue.", "Isi assignee, priority, size, story points, dan iteration di Jira supaya jelas siapa mengerjakan apa dan kapan."],
    ["Branch", "In Progress", "Kerjakan di branch sendiri.", "Satu branch per issue, bukan langsung di <code class=\"ccode\">main</code>. Status issue berpindah ke In Progress."],
    ["Pull Request", "In Review", "Buka pull request.", "Tulis apa yang berubah, issue terkait, dan cara memeriksanya. Status issue berpindah ke In Review."],
    ["Review & merge", "Done", "Anggota lain review, lalu merge.", "Membuka pull request belum berarti selesai. Done berarti hasilnya sudah diperiksa."]
  ];
  let wfI = 0;
  $("#wfSteps").innerHTML = wf.map((w, i) => `${i ? '<span class="ar2" aria-hidden="true">→</span>' : ""}<button data-i="${i}"><b>${w[0].replace("&", "&amp;")}</b><small>${w[1]}</small></button>`).join("");
  function paintWf() {
    $$("#wfSteps button").forEach((b, k) => { b.classList.toggle("is-on", k === wfI); b.classList.toggle("is-done", k < wfI); b.setAttribute("aria-pressed", k === wfI); });
    const w = wf[wfI];
    $("#wfTask").dataset.s = wfI;
    $("#wfTask").innerHTML = `<div class="tk-h"><span class="tk-id">Contoh dari board · RVN-81</span><span class="tk-st">${w[1]}</span></div>
      <b>Perbaikan Achievements dan About</b>
      <div class="tk-f"><span>Assignee</span><em>Raka</em><span>Prioritas</span><em>High</em><span>Story point</span><em>3</em><span>Jenis</span><em>TK</em></div>
      <div class="tk-bar">${wf.map((_, k) => `<i class="${k <= wfI ? "on" : ""}"></i>`).join("")}</div>`;
    $("#wfDesc").innerHTML = `<span class="label">Tahap ${wfI + 1} dari 4</span><h4>${w[2]}</h4><p>${w[3]}</p>`;
    $("#wfNext").textContent = wfI === 3 ? "Ulangi dari awal ↺" : "Majukan tugas →";
  }
  $$("#wfSteps button").forEach(b => b.addEventListener("click", () => { wfI = +b.dataset.i; paintWf(); }));
  $("#wfNext").addEventListener("click", () => { wfI = (wfI + 1) % 4; paintWf(); });
  const spEnter = Deck.hooks.sprint.step;
  Deck.on("sprint", { enter() { wfI = 0; paintWf(); } });
  addEventListener("resize", () => { if (Deck.slide("sprint").classList.contains("is-active")) spEnter(Deck.step); });

  /* ---------- 15b board Jira RVN (data: js/jiradata.js, dibaca langsung dari Jira, 27 Des 2026) ---------- */
  const J = window.JIRA || [];
  const jKey = { "Done": "ok", "In Review": "wait", "To Do": "todo" };
  const jCount = (l, s) => l.filter(x => x.st === s).length;
  const jDone = jCount(J, "Done");
  const C3 = 2 * Math.PI * 100; $("#jbRing").style.strokeDasharray = C3;
  $("#jbRing").style.strokeDashoffset = C3 * (1 - jDone / J.length);
  $("#jbPct").textContent = `${Math.round(jDone / J.length * 100)}%`;
  $("#jbDone").textContent = jDone; $("#jbRev").textContent = jCount(J, "In Review"); $("#jbTodo").textContent = jCount(J, "To Do");
  $("#jira .title").innerHTML = `${J.length} issue, <em>${jDone} selesai.</em>`;
  const pics = ["Evan", "Rizky", "Vassell", "Raka"];
  $("#jbMods").innerHTML = [["", "Semua PIC", J], ...pics.map(p => [p, p, J.filter(x => x.who === p)])].map(([v, n, l]) =>
    `<button data-m="${v}" aria-pressed="false"><span class="mn">${n}</span><span class="mb"><i class="ok" style="flex:${jCount(l, "Done")}"></i><i class="wait" style="flex:${jCount(l, "In Review")}"></i><i class="todo" style="flex:${jCount(l, "To Do")}"></i></span><span class="mc">${jCount(l, "Done")}/${l.length}</span></button>`).join("");
  $("#jbPri").innerHTML = ["High", "Medium", "Low"].map(p => `<div class="hw"><b>${J.filter(x => x.pri === p).length}</b><span>prioritas ${p}</span></div>`).join("");
  let jbM = "", jbF = "", jbSel = null;
  $("#jbF").innerHTML = [["", "Semua"], ["Done", "Done"], ["In Review", "Review"], ["To Do", "To Do"]].map(f => `<button data-f="${f[0]}" aria-pressed="false">${f[1]}</button>`).join("");
  function paintJb() {
    $$("#jbMods button").forEach(b => { const on = b.dataset.m === jbM; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    $$("#jbF button").forEach(b => { const on = b.dataset.f === jbF; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); });
    const list = J.filter(x => (!jbM || x.who === jbM) && (!jbF || x.st === jbF));
    $("#jbLt").textContent = `${jbM || "Semua PIC"} · ${list.length} issue`;
    $("#jbRows").innerHTML = list.length ? list.map(x => `<button class="trow" data-k="${x.k}" aria-pressed="false"><span class="d ${jKey[x.st]}"></span><span class="id">${x.k}</span><span class="v">${esc(x.s)}</span></button>`).join("") : `<p class="rs-none">Tidak ada issue dengan filter ini.</p>`;
    $$("#jbRows .trow").forEach(r => r.addEventListener("click", () => { jbSel = r.dataset.k; showJb(); }));
    if (!list.some(x => x.k === jbSel)) jbSel = list.length ? list[0].k : null;
    showJb();
  }
  function showJb() {
    $$("#jbRows .trow").forEach(r => { const on = r.dataset.k === jbSel; r.classList.toggle("is-on", on); r.setAttribute("aria-pressed", on); });
    const x = J.find(y => y.k === jbSel);
    $("#jbDet").innerHTML = x ? `<div class="dh"><span class="id">${x.k}</span><span class="pill-s ${jKey[x.st]}">${x.st}</span></div>
      <h3>${esc(x.s)}</h3>
      <dl><div><dt>Penanggung jawab (PIC)</dt><dd>${x.who}</dd></div><div><dt>Prioritas</dt><dd>${x.pri}</dd></div><div><dt>Jenis issue</dt><dd>${x.typ}</dd></div><div><dt>Dibuat</dt><dd>${x.c}</dd></div></dl>` : `<p class="rs-none">Pilih issue di sebelah kiri.</p>`;
  }
  $$("#jbMods button").forEach(b => b.addEventListener("click", () => { jbM = b.dataset.m; paintJb(); }));
  $$("#jbF button").forEach(b => b.addEventListener("click", () => { jbF = b.dataset.f; paintJb(); }));
  Deck.on("jira", { enter() { jbM = ""; jbF = ""; jbSel = null; paintJb(); } });

  /* ---------- 17 contributions (bukti: board Jira RVN, js/jiradata.js) ---------- */
  const jiraEv = (n) => { const l = (window.JIRA || []).filter(x => x.who === n); return l.length ? `Jira RVN: ${l.length} issue, ${l.filter(x => x.st === "Done").length} selesai` : ""; };
  $("#ct").innerHTML = team.map((m, i) => `<div class="card ctc" data-a style="--i:${i + 2}"><div class="top"><img src="${m.photo}" alt="${m.name}"><div><b>${m.name}</b><span class="r">${m.pos} · ${m.role}</span></div></div>
    <span class="pic">${m.pic}</span><ul>${m.work.map(w => `<li>${w}</li>`).join("")}</ul><div class="ev">${m.full}<br>${jiraEv(m.name)}</div></div>`).join("");

  /* ---------- 16 closing ---------- */
  /* ================= 10 slide utama: ringkasan; detailnya ada di lampiran (memakai data dari blok lain di file ini) ================= */
  $("#mTeam").innerHTML = team.map(m => `<div class="card mt"><img src="${m.photo}" alt="${m.name}"><div><b>${m.name}</b><span class="pos">${m.pos}</span><p class="role">${m.role}</p><p class="foc">${m.focus}</p></div></div>`).join("");

  $("#mSw").innerHTML = tokens.slice(0, 5).map(t => `<span class="sw"><i style="background:${t[1]}"></i>${t[0]}</span>`).join("");
  $("#mHeur").innerHTML = `<span class="label">Heuristik yang dipakai · contoh buktinya</span>` + heur.map((h, i) => `<div class="mh"><span class="n">${String(i + 1).padStart(2, "0")}</span><div><b>${h[0]}</b><span>${esc(h[2][0])}</span></div></div>`).join("");

  $("#mFlow").innerHTML = ["Pengunjung|browser", "Vue 3 SPA|di Vercel", "Supabase|Auth, database, Storage"].map((x, i) => { const [a, b] = x.split("|"); return `${i ? '<span class="ar2" aria-hidden="true">→</span>' : ""}<div class="hw"><b>${a}</b><span>${b}</span></div>`; }).join("");
  $("#mTech").innerHTML = `<span class="label">Teknologi dan perannya</span>` + tech.map(t => `<div class="mt-r"><b>${t[1]}</b><span>${esc(t[3])}</span><i>${t[2]}</i></div>`).join("");

  /* slide 8: ringkasan pengujian, dihitung dari js/testdata.js */
  (() => {
    const okN3 = count(T, "Lulus"), badN = count(T, "Gagal"), waitN = count(T, "Belum diuji");
    const Cc = 2 * Math.PI * 100;
    $("#mtRing").style.strokeDasharray = Cc; $("#mtRing").style.strokeDashoffset = Cc * (1 - okN3 / T.length);
    $("#mtPct").textContent = `${Math.round(okN3 / T.length * 100)}%`;
    $("#mtOk").textContent = okN3; $("#mtBad").textContent = badN; $("#mtWait").textContent = waitN;
    $("#uji-ringkas .title").innerHTML = `Diuji per variabel, <em>${okN3} dari ${T.length} lulus.</em>`;
    const hw3 = { selenium: T.filter(t => t.how === "selenium").length, mock: T.filter(t => t.how === "mock").length, prod: T.filter(t => t.how === "prod").length, backend: T.filter(t => t.how === "backend").length };
    $("#mtChips").innerHTML = [["selenium", "Selenium di localhost"], ["mock", "Selenium dengan mock Supabase"], ["prod", "Langsung di production"], ["backend", "Menunggu backend nyata"]].filter(([k]) => hw3[k]).map(([k, n]) => `<span><b>${hw3[k]}</b>${n}</span>`).join("");
    $("#mtMods").innerHTML = mods.map(m => { const l = T.filter(t => t.mod === m); const o = count(l, "Lulus"), b = count(l, "Gagal"), w = count(l, "Belum diuji"); return `<div class="mm"><span class="mn">${esc(m)}</span><span class="mb"><i class="ok" style="flex:${o}"></i><i class="bad" style="flex:${b}"></i><i class="wait" style="flex:${w}"></i></span><span class="mc">${o}/${l.length}</span></div>`; }).join("");
    const rv = T.filter(t => t.rev && !t.fix), fx3 = T.filter(t => t.fix), op = T.filter(t => t.st !== "Lulus");
    const rows = [];
    if (rv.length) rows.push(`<div class="mf"><b>${rv.length}</b><span>lulus setelah harapan direvisi (${rv.map(t => t.id).join(", ")}): kolom wajib ditolak validasi browser, pesan khusus tidak sempat tampil.</span></div>`);
    if (fx3.length) rows.push(`<div class="mf"><b>${fx3.length}</b><span>lulus setelah kode diperbaiki (${fx3.map(t => t.id).join(", ")}): pesan error ukuran gambar kini menyebut batasnya.</span></div>`);
    if (op.length) rows.push(`<div class="mf wait"><b>${op.length}</b><span>belum diuji: ${op.map(t => `${t.id} (${esc(t.var)})`).join(", ")}.</span></div>`);
    $("#mtFind").innerHTML = rows.join("");
  })();

  /* slide 9: sprint, ringkasan Jira, dan kontribusi */
  (() => {
    $("#tim-manajemen .title").innerHTML = `Empat sprint, <em>${J.length} issue di Jira.</em>`;
    $("#mSprints").innerHTML = sprints.map(s => `<div class="card ms-c"><span class="label">${s[0]}</span><h3>${s[1]}</h3><small>${s[2]}</small></div>`).join("");
    const dn = jCount(J, "Done"), Cj = 2 * Math.PI * 100;
    $("#mjRing").style.strokeDasharray = Cj; $("#mjRing").style.strokeDashoffset = Cj * (1 - dn / J.length);
    $("#mjPct").textContent = `${Math.round(dn / J.length * 100)}%`;
    $("#mjCnt").innerHTML = `<b>${dn}</b> dari ${J.length} issue selesai<br><span>${jCount(J, "In Review")} In Review · ${jCount(J, "To Do")} To Do</span>`;
    $("#mjPic").innerHTML = pics.map(p => { const l = J.filter(x => x.who === p); return `<div class="mm"><span class="mn">${p}</span><span class="mb"><i class="ok" style="flex:${jCount(l, "Done")}"></i><i class="wait" style="flex:${jCount(l, "In Review")}"></i><i class="todo" style="flex:${jCount(l, "To Do")}"></i></span><span class="mc">${jCount(l, "Done")}/${l.length}</span></div>`; }).join("");
    $("#mContrib").innerHTML = team.map(m => `<div class="card mc-c"><div class="top"><img src="${m.photo}" alt="${m.name}"><div><b>${m.name}</b><span>${m.pic}</span></div></div><ul>${m.work.slice(0, 3).map(w => `<li>${w}</li>`).join("")}</ul><div class="ev">${jiraEv(m.name)}</div></div>`).join("");
  })();

  /* daftar lampiran (dibuat dari atribut data-code) dan kode lampiran di footer */
  (() => {
    const lamp = $$("section.slide[data-backup][data-code]").filter(s => s.id !== "lampiran");
    const groups = { A: "Identitas dan UI", B: "Arsitektur dan teknologi", C: "Flow dan state", D: "API dan data", E: "Pengujian", F: "Tim dan manajemen", G: "Pendukung" };
    $("#lampGrid").innerHTML = Object.entries(groups).map(([g, name]) => `<div class="card lg"><h3><b>${g}</b>${name}</h3>${lamp.filter(s => s.dataset.code[0] === g).map(s => `<button data-id="${s.id}"><span class="id">${s.dataset.code}</span>${esc(s.dataset.title)}</button>`).join("")}</div>`).join("");
    $$("#lampGrid button").forEach(b => b.addEventListener("click", () => Deck.go(b.dataset.id)));
    lamp.forEach(s => { const f = $(".s-foot span", s); if (f) f.textContent = `Raven · Kelompok 5 · Lampiran ${s.dataset.code}`; });
  })();


  Deck.on("penutup", { step(n) { document.body.classList.toggle("no-brand", n === 1); }, leave() { document.body.classList.remove("no-brand"); } });

  /* ---------- C1 rubric map ---------- */
  const rub = [
    ["Implementasi UI dan Integrasi", "50%", "Arsitektur dan teknologi (slide 5), flow dan state (slide 6), API dan data (slide 7); detail di Lampiran B, C, D"],
    ["Testing dan Prinsip Desain Interaksi", "10%", "Heuristik (slide 4), strategi, hasil uji, temuan, dan uji perangkat (slide 8); detail di Lampiran A dan E"],
    ["Oral Presentation / Pitch Deck", "20%", "Struktur 8 bagian deck ini dan demo live"],
    ["Kinerja Tim dan Manajemen Proyek", "20%", "Identitas tim (slide 2), Sprint, Board Jira, dan Kontribusi (slide 9); detail di Lampiran F"]
  ];
  $("#rbT").innerHTML = `<div class="h">Komponen penilaian</div><div class="h">Bobot</div><div class="h">Dijawab di</div>` + rub.map(r => `<div class="w">${r[0]}</div><div class="pct">${r[1]}</div><div>${r[2]}</div>`).join("");
})();
