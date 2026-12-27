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
      pic: "PIC UI dan prototype", work: ["Homepage", "Projects dan Project Detail", "UI, prototype, dan perbaikan", "Menjaga konsistensi UI dan konten"] },
    { name: "Evan", full: "Evan Octavianus Haryo Handoko", pos: "CTO", role: "Project Manager & Backend Developer", photo: "img/evan.webp",
      focus: "Memimpin jalannya proyek dan membangun sisi server yang andal.",
      sp: ["Project planning", "REST API", "Desain database", "Arsitektur backend"],
      pic: "Project Manager", work: ["Arah produk dan prioritas", "GitHub Project, README, notulen", "Status update dan laporan", "Rekap SUS, menguji 5 responden"] },
    { name: "Vassell", full: "Vassell Enha Atthayya", pos: "COO", role: "Cloud Engineer & UI/UX Designer", photo: "img/vassell.webp",
      focus: "Merancang pengalaman pengguna dan memastikan produk berjalan stabil di cloud.",
      sp: ["UI/UX design", "Prototyping", "Deployment cloud", "CI/CD"],
      pic: "PIC UI dan prototype", work: ["Team dan Member Profile", "UI, prototype, dan perbaikan", "Integrasi dan pemeriksaan pull request"] },
    { name: "Raka", full: "Raka Rahmatullah Firdaus", pos: "CFO", role: "Quality Assurance & Front-end Developer", photo: "img/raka.webp",
      focus: "Mengubah desain menjadi antarmuka yang rapi dan memastikan semuanya teruji.",
      sp: ["Implementasi front-end", "Quality assurance", "Uji usability (SUS)", "Anggaran proyek"],
      pic: "PIC UI dan prototype", work: ["About Us", "UI, prototype, dan perbaikan", "Testing: menyusun dan menjalankan test case", "Quality assurance sebelum rilis"] }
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
  /* keempat screenshot sudah ada di HTML; di sini hanya ditampilkan atau disembunyikan */
  const shotPath = { home: "/", services: "/services", team: "/team", cover: "/work/raven-website" };
  const showShot = (v) => {
    $$("#shots img").forEach(img => img.classList.toggle("on", img.dataset.v === v));
    $("#shotUrl").textContent = "raven-incorporate.vercel.app" + shotPath[v];
  };
  const setShot = Deck.seg($("#shotSeg"), showShot);
  Deck.on("desain", { enter() { tokNote(2); setShot("home"); showShot("home"); } });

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
    ["Issue", "Todo", "Catat pekerjaan sebagai issue.", "Isi assignee, priority, size, story points, dan iteration supaya jelas siapa mengerjakan apa dan kapan."],
    ["Branch", "In Progress", "Kerjakan di branch sendiri.", "Satu branch per fitur. Raka mengerjakan halaman About di branch <code class=\"ccode\">Fitur-About</code> (commit 17 Nov), tanpa menyentuh <code class=\"ccode\">main</code>."],
    ["Pull Request", "In Review", "Buka pull request.", "PR #8 \"Membuat Fitur About\" dibuka ke <code class=\"ccode\">main</code>: apa yang berubah dan cara memeriksanya."],
    ["Review & merge", "Done", "Anggota lain review, lalu merge.", "PR #8 di-merge Evan pada 18 Nov. Membuka PR belum berarti selesai; Done berarti hasil sudah diperiksa."]
  ];
  let wfI = 0;
  $("#wfSteps").innerHTML = wf.map((w, i) => `${i ? '<span class="ar2" aria-hidden="true">→</span>' : ""}<button data-i="${i}"><b>${w[0].replace("&", "&amp;")}</b><small>${w[1]}</small></button>`).join("");
  function paintWf() {
    $$("#wfSteps button").forEach((b, k) => { b.classList.toggle("is-on", k === wfI); b.classList.toggle("is-done", k < wfI); b.setAttribute("aria-pressed", k === wfI); });
    const w = wf[wfI];
    $("#wfTask").dataset.s = wfI;
    $("#wfTask").innerHTML = `<div class="tk-h"><span class="tk-id">Contoh nyata · PR #8</span><span class="tk-st">${w[1]}</span></div>
      <b>Membuat Fitur About</b>
      <div class="tk-f"><span>Assignee</span><em>Raka</em><span>Branch</span><em>${wfI ? "Fitur-About" : "–"}</em><span>PR</span><em>${wfI >= 2 ? "#8 → main" : "–"}</em><span>Merge</span><em>${wfI === 3 ? "Evan · 18 Nov" : "–"}</em></div>
      <div class="tk-bar">${wf.map((_, k) => `<i class="${k <= wfI ? "on" : ""}"></i>`).join("")}</div>`;
    $("#wfDesc").innerHTML = `<span class="label">Tahap ${wfI + 1} dari 4</span><h4>${w[2]}</h4><p>${w[3]}</p>`;
    $("#wfNext").textContent = wfI === 3 ? "Ulangi dari awal ↺" : "Majukan tugas →";
  }
  $$("#wfSteps button").forEach(b => b.addEventListener("click", () => { wfI = +b.dataset.i; paintWf(); }));
  $("#wfNext").addEventListener("click", () => { wfI = (wfI + 1) % 4; paintWf(); });
  const spEnter = Deck.hooks.sprint.step;
  Deck.on("sprint", { enter() { wfI = 0; paintWf(); } });
  addEventListener("resize", () => { if (Deck.slide("sprint").classList.contains("is-active")) spEnter(Deck.step); });

  /* ---------- 15 GitHub (data repo per 27 Des 2026) ---------- */
  const commitsPerDay = { "2026-11-06": 1, "2026-11-14": 3, "2026-11-15": 4, "2026-11-16": 10, "2026-11-17": 1, "2026-11-18": 1, "2026-11-28": 2, "2026-12-03": 13, "2026-12-04": 7, "2026-12-08": 4, "2026-12-09": 3, "2026-12-27": 1 };
  const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const days = [];
  for (let d = new Date(Date.UTC(2026, 10, 6)); d <= new Date(Date.UTC(2026, 11, 27)); d.setUTCDate(d.getUTCDate() + 1)) {
    const k = d.toISOString().slice(0, 10); days.push([k, commitsPerDay[k] || 0, `${d.getUTCDate()} ${bulan[d.getUTCMonth()]}`]);
  }
  const maxC = Math.max(...days.map(d => d[1]));
  $("#ghBars").innerHTML = days.map(d => `<div class="gb${d[1] ? "" : " z"}" data-t="${d[2]}: ${d[1]} commit"><i style="height:${d[1] ? Math.max(6, d[1] / maxC * 100) : 2}%"></i>${["6 Nov", "16 Nov", "28 Nov", "3 Des", "9 Des", "27 Des"].includes(d[2]) ? `<small>${d[2]}</small>` : ""}</div>`).join("");
  $$("#ghBars .gb").forEach(b => {
    b.addEventListener("mouseenter", () => { $("#ghTip").textContent = b.dataset.t; b.classList.add("is-on"); });
    b.addEventListener("mouseleave", () => { $("#ghTip").textContent = "Arahkan ke batang untuk detail"; b.classList.remove("is-on"); });
  });
  const prs = [
    [10, "menambahkan link LinkedIn Raka", "Raka", "Menambahkan-Linkin", "8 Des", "Vassell"],
    [9, "redesign agency site, wordmark logo, Plus Jakarta Sans", "Vassell", "feat/raven-agency", "3 Des", "Vassell"],
    [8, "Membuat Fitur About", "Raka", "Fitur-About", "18 Nov", "Evan"],
    [7, "Docs/readme raven", "Vassell", "docs/readme-raven", "16 Nov", "Evan"],
    [6, "docs: cache-bust gambar README", "Vassell", "docs/readme-cachebust", "16 Nov", "Vassell"],
    [5, "Docs/readme raven", "Vassell", "docs/readme-raven", "16 Nov", "Evan"],
    [4, "docs: README animasi Raven, logo transparan", "Vassell", "docs/readme-raven", "", ""],
    [3, "add AMANIN photo and Achievements nav link", "Vassell", "fitur/achievements", "14 Nov", "Vassell"],
    [2, "add Achievements page prototype (RVN-67)", "Vassell", "fitur/achievements", "14 Nov", "Vassell"],
    [1, "Penambahan fitur dan section project", "Rizky", "Fitur-Project", "14 Nov", "Rizky"]
  ];
  $("#ghList").innerHTML = prs.map((p, i) => `<button data-i="${i}"><span class="n">#${p[0]}</span><span class="t">${esc(p[1])}</span><span class="s ${p[4] ? "m" : "c"}">${p[4] ? "merged" : "closed"}</span></button>`).join("");
  function showPr(i) {
    const p = prs[i];
    $$("#ghList button").forEach((b, k) => b.classList.toggle("is-on", k === i));
    $("#ghD").innerHTML = `<div><dt>Penulis</dt><dd>${p[2]}</dd></div><div><dt>Branch</dt><dd><code>${p[3]}</code> → <code>main</code></dd></div>
      <div><dt>Status</dt><dd>${p[4] ? `Di-merge ${p[5]}, ${p[4]}${p[2] !== p[5] ? " · direview anggota lain" : ""}` : "Ditutup tanpa merge, diganti PR berikutnya"}</dd></div>`;
  }
  $$("#ghList button").forEach(b => b.addEventListener("click", () => showPr(+b.dataset.i)));
  Deck.on("github", { enter() { showPr(2); setTimeout(() => Deck.count(Deck.slide("github")), 450); } });

  /* ---------- 16 contributions ---------- */
  const ghEv = {
    Rizky: ["@Rizksan28", "Initial commit, PR #1 Fitur-Project (section project)"],
    Evan: ["@VanTheMischief", "README & assets, merge PR #5, #7, #8"],
    Vassell: ["@vassellenha", "PR #2, #3, #5–#7, #9 (redesign agency), merge PR #2, #3, #6, #9, #10"],
    Raka: ["@RakaRF", "PR #8 Fitur About, PR #10 LinkedIn"]
  };
  $("#ct").innerHTML = team.map((m, i) => `<div class="card ctc" data-a style="--i:${i + 2}"><div class="top"><img src="${m.photo}" alt="${m.name}"><div><b>${m.name}</b><span class="r">${m.pos} · ${m.role}</span></div></div>
    <span class="pic">${m.pic}</span><ul>${m.work.map(w => `<li>${w}</li>`).join("")}</ul><div class="ev"><b>${ghEv[m.name][0]}</b>${ghEv[m.name][1]}</div></div>`).join("");

  /* ---------- 16 closing ---------- */
  Deck.on("penutup", { step(n) { document.body.classList.toggle("no-brand", n === 1); }, leave() { document.body.classList.remove("no-brand"); } });

  /* ---------- C1 rubric map ---------- */
  const rub = [
    ["Implementasi UI dan Integrasi", "50%", "Arsitektur, BaseButton, User flow, State, API, Loading/Error/Empty (slide 7–12)"],
    ["Testing dan Prinsip Desain Interaksi", "10%", "Heuristik (slide 6), hasil uji dan temuan (slide 13–14)"],
    ["Oral Presentation / Pitch Deck", "20%", "Struktur 8 bagian deck ini dan demo live"],
    ["Kinerja Tim dan Manajemen Proyek", "20%", "Identitas tim, Sprint dan Jira, GitHub, Kontribusi (slide 3, 15, 16, 17)"]
  ];
  $("#rbT").innerHTML = `<div class="h">Komponen penilaian</div><div class="h">Bobot</div><div class="h">Dijawab di</div>` + rub.map(r => `<div class="w">${r[0]}</div><div class="pct">${r[1]}</div><div>${r[2]}</div>`).join("");
})();
