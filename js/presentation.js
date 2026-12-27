/* =========================================================
   Presentation engine (diadaptasi dari deck Kelompok C1)
   Slides are addressed by id, so the order can change freely.
   A slide can hold several steps (data-steps). Arrow keys walk
   through the steps before moving to the next slide.
   Slides marked data-backup sit outside the main sequence.
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const Deck = {
    hooks: {},          // slide id -> { enter(), leave(), step(n), key(e), escape() }
    cur: -1, step: 0,
    on(id, h) { this.hooks[id] = Object.assign(this.hooks[id] || {}, h); },
    slide: (id) => document.getElementById(id),
    reduced: () => document.body.classList.contains("reduce-motion") || matchMedia("(prefers-reduced-motion: reduce)").matches,
    $, $$
  };
  window.Deck = Deck;

  const stage = $("#stage");
  let slides = [], mains = [], backs = [], lastMain = { i: 0, step: 0 };
  const hook = () => Deck.hooks[slides[Deck.cur] && slides[Deck.cur].id] || {};
  const isBack = (i) => slides[i].hasAttribute("data-backup");
  const maxStep = (i) => Math.max(1, +(slides[i].dataset.steps || 1)) - 1;

  /* ---------- fixed-canvas scaling ---------- */
  function fit() {
    const s = Math.min(innerWidth / 1920, innerHeight / 1080);
    stage.style.transform = `translate(${-960 * s}px, ${-540 * s}px) scale(${s})`;
    Deck.scale = s;
  }
  addEventListener("resize", fit);
  document.addEventListener("scroll", (e) => {
    const t = e.target;
    if (t === stage || (t.classList && (t.classList.contains("slide") || t.classList.contains("s-body")))) { t.scrollTop = 0; t.scrollLeft = 0; }
  }, true);

  /* ---------- steps inside a slide ---------- */
  function paintStep(s, n) {
    s.dataset.step = n;
    $$("[data-from], [data-at], [data-until]", s).forEach(el => {
      const d = el.dataset;
      const on = (d.from === undefined || n >= +d.from) && (d.at === undefined || d.at.split(" ").includes(String(n))) && (d.until === undefined || n <= +d.until);
      el.classList.toggle("is-shown", on);
      el.inert = !on;
    });
  }
  /* Elements with data-spot stay visible; the matching one is emphasised. */
  Deck.spot = (root, key) => $$("[data-spot]", root).forEach(el => {
    const on = key !== null && el.dataset.spot.split(" ").includes(String(key));
    el.classList.toggle("is-spot", on);
    el.classList.toggle("is-dim", key !== null && !on);
  });
  function setStep(n) {
    n = Math.max(0, Math.min(maxStep(Deck.cur), n));
    Deck.step = n;
    paintStep(slides[Deck.cur], n);
    if (hook().step) hook().step(n);
    const m = maxStep(Deck.cur);
    $("#dots").innerHTML = m ? Array.from({ length: m + 1 }, (_, k) => `<i class="${k === n ? "is-on" : ""}"></i>`).join("") : "";
    writeHash();
  }
  function writeHash() {
    const i = Deck.cur, base = isBack(i) ? `c${backs.indexOf(i) + 1}` : mains.indexOf(i) + 1;
    history.replaceState(null, "", `#${base}${Deck.step ? "." + (Deck.step + 1) : ""}`);
  }

  /* ---------- navigation ---------- */
  function go(target, step = 0) {
    let i = typeof target === "string" ? slides.findIndex(s => s.id === target) : target;
    if (i < 0) return;
    i = Math.max(0, Math.min(slides.length - 1, i));
    const prev = Deck.cur;
    if (i === prev) { setStep(step); return; }
    if (prev >= 0) {
      if (hook().leave) hook().leave();
      if (!isBack(prev) && isBack(i)) lastMain = { i: prev, step: Deck.step };
    }
    slides.forEach((s, k) => {
      const on = k === i;
      s.classList.toggle("is-active", on);
      s.classList.toggle("is-before", k < i);
      s.setAttribute("aria-hidden", on ? "false" : "true");
      s.inert = !on;
    });
    Deck.cur = i;
    const back = isBack(i), list = back ? backs : mains, pos = list.indexOf(i);
    $("#counter").innerHTML = back ? `<b>${slides[i].dataset.code || "L" + (pos + 1)}</b> / ${list.length}` : `<b>${String(pos + 1).padStart(2, "0")}</b> / ${list.length}`;
    $("#slideName").textContent = slides[i].dataset.title || "";
    $("#progress i").style.width = back ? "100%" : `${((pos + 1) / list.length) * 100}%`;
    document.body.classList.toggle("in-backup", back);
    document.body.classList.toggle("no-brand", slides[i].id === "cover");
    $$("#overview button[data-i]").forEach(b => b.classList.toggle("is-on", +b.dataset.i === i));
    if (window.Scenes) window.Scenes.set(slides[i].dataset.scene || null, slides[i]);
    if (hook().enter) hook().enter();
    setStep(step);
    document.title = `${slides[i].dataset.title} | Raven Pitch Deck`;
  }
  function next() {
    if (Deck.step < maxStep(Deck.cur)) return setStep(Deck.step + 1);
    const list = isBack(Deck.cur) ? backs : mains, k = list.indexOf(Deck.cur);
    if (k < list.length - 1) go(list[k + 1]);
  }
  function prev() {
    if (Deck.step > 0) return setStep(Deck.step - 1);
    const list = isBack(Deck.cur) ? backs : mains, k = list.indexOf(Deck.cur);
    if (k > 0) go(list[k - 1], maxStep(list[k - 1]));
    else if (isBack(Deck.cur)) leaveBackup();
  }
  function leaveBackup() { go(lastMain.i, lastMain.step); }
  function toggleBackup() { if (!backs.length) return; isBack(Deck.cur) ? leaveBackup() : go(backs[0]); }
  Object.assign(Deck, { go, next, prev, setStep });

  function fromHash() {
    const m = /^#(c?)(\d+)(?:\.(\d+))?$/.exec(location.hash);
    if (!m) return null;
    const list = m[1] ? backs : mains, i = list[+m[2] - 1];
    return i === undefined ? null : { i, step: m[3] ? +m[3] - 1 : 0 };
  }

  /* ---------- fullscreen ---------- */
  function toggleFS() {
    const d = document, el = d.documentElement;
    if (!d.fullscreenElement && !d.webkitFullscreenElement) (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
    else (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  }
  function onFS() { document.body.classList.toggle("is-fs", !!(document.fullscreenElement || document.webkitFullscreenElement)); fit(); }
  document.addEventListener("fullscreenchange", onFS);
  document.addEventListener("webkitfullscreenchange", onFS);

  /* ---------- overlays (focus is kept inside while open) ---------- */
  let openEl = null, backFocus = null;
  function openOverlay(el) {
    if (openEl) closeOverlay();
    openEl = el; backFocus = document.activeElement;
    el.classList.add("is-open");
    slides[Deck.cur].inert = true; $("#hud").inert = true;
    setTimeout(() => { const f = $("button.is-on", el) || $("button", el); if (f) f.focus(); }, 60);
  }
  function closeOverlay() {
    if (!openEl) return;
    openEl.classList.remove("is-open"); openEl = null;
    slides[Deck.cur].inert = false; $("#hud").inert = false;
    if (backFocus && backFocus.focus) backFocus.focus();
  }
  function trapTab(e) {
    const f = $$("button", openEl); if (!f.length) return;
    const k = f.indexOf(document.activeElement);
    const n = e.shiftKey ? (k <= 0 ? f.length - 1 : k - 1) : (k === f.length - 1 ? 0 : k + 1);
    f[n].focus(); e.preventDefault();
  }

  /* ---------- cursor auto-hide ---------- */
  let idleT, overKeep = false;
  function keepCursor() {
    const a = document.activeElement;
    return !!openEl || overKeep || !!(a && (a.matches("input, select, textarea") || a.closest("[data-keep-cursor]")));
  }
  function wake() {
    document.body.classList.remove("is-idle"); document.body.classList.add("hud-on");
    clearTimeout(idleT); idleT = setTimeout(sleep, 4000);
  }
  function sleep() {
    if (!$("#hud").matches(":hover, :focus-within")) document.body.classList.remove("hud-on");
    if (keepCursor()) { idleT = setTimeout(sleep, 4000); return; }
    document.body.classList.add("is-idle");
  }
  addEventListener("mousemove", (e) => { overKeep = !!(e.target.closest && e.target.closest("[data-keep-cursor]")); wake(); });
  addEventListener("mousedown", wake);

  /* a mouse click must not leave focus on a button, or Space would press it again */
  document.addEventListener("click", (e) => {
    if (!e.detail) return;
    const b = e.target.closest && e.target.closest(".slide button, .slide [role=button], #hud button");
    if (b && b.blur) b.blur();
  });

  /* ---------- keyboard ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const t = e.target, k = e.key, is = (q) => t && t.matches && t.matches(q);
    if (openEl) {
      if (k === "Tab") return trapTab(e);
      if (k === "Escape" || (k.toLowerCase() === "o" && openEl.id === "overview") || (k === "?" && openEl.id === "help")) { closeOverlay(); e.preventDefault(); }
      return;
    }
    if (k === "Escape") {
      if (hook().escape && hook().escape()) { e.preventDefault(); return; }
      if (isBack(Deck.cur)) { leaveBackup(); e.preventDefault(); }
      return;
    }
    if (is("input:not([type=range]), select, textarea")) return;
    if (is("input[type=range]") && (k.startsWith("Arrow") || k === "Home" || k === "End" || k.startsWith("Page"))) return;
    if ((k === "Enter" || k === " ") && is("[role=button]:not(button)")) { t.dispatchEvent(new MouseEvent("click", { bubbles: true })); e.preventDefault(); return; }
    if (hook().key && hook().key(e)) { e.preventDefault(); return; }
    switch (k) {
      case "ArrowRight": case "PageDown": if (e.shiftKey) { const l = isBack(Deck.cur) ? backs : mains, j = l.indexOf(Deck.cur) + 1; if (j < l.length) go(l[j]); } else next(); e.preventDefault(); break;
      case " ": if (is("button")) return; next(); e.preventDefault(); break;
      case "ArrowLeft": case "PageUp": if (e.shiftKey) { const l = isBack(Deck.cur) ? backs : mains, j = l.indexOf(Deck.cur) - 1; if (j >= 0) go(l[j]); } else prev(); e.preventDefault(); break;
      case "Home": go(mains[0]); e.preventDefault(); break;
      case "End": go(mains[mains.length - 1]); e.preventDefault(); break;
      case "f": case "F": toggleFS(); break;
      case "o": case "O": openOverlay($("#overview")); e.preventDefault(); break;
      case "b": case "B": toggleBackup(); break;
      case "?": openOverlay($("#help")); e.preventDefault(); break;
      case "m": case "M": document.body.classList.toggle("reduce-motion"); if (window.Scenes) window.Scenes.refresh(); break;
    }
  });

  /* touch swipe */
  let tx = null, ty = null;
  stage.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && !e.target.closest("[data-keep-cursor], input")) (dx < 0 ? next : prev)();
    tx = ty = null;
  });
  addEventListener("hashchange", () => { const h = fromHash(); if (h && (h.i !== Deck.cur || h.step !== Deck.step)) go(h.i, h.step); });

  /* ---------- helpers shared by slide modules ---------- */
  Deck.seg = (el, cb) => {
    const bs = $$("button", el);
    const mark = (b) => bs.forEach(x => { x.classList.toggle("is-on", x === b); x.setAttribute("aria-pressed", x === b); });
    bs.forEach(b => b.addEventListener("click", () => { mark(b); cb(b.dataset.v, b); }));
    mark(bs.find(b => b.classList.contains("is-on")) || bs[0]);
    return (v) => { const b = bs.find(x => x.dataset.v === String(v)); if (b) mark(b); };
  };
  Deck.num = (n, dec = 0) => Number(n).toLocaleString("id-ID", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  Deck.rp = (n) => (n < 0 ? "−" : "") + "Rp" + Math.round(Math.abs(n)).toLocaleString("id-ID");
  Deck.rpShort = (n) => {
    const a = Math.abs(n), s = n < 0 ? "−" : "";
    if (a >= 1e9) return `${s}Rp${(a / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 2 })} M`;
    if (a >= 1e6) return `${s}Rp${(a / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`;
    if (a >= 1e3) return `${s}Rp${(a / 1e3).toLocaleString("id-ID", { maximumFractionDigits: 0 })} rb`;
    return `${s}Rp${a}`;
  };
  Deck.tween = (from, to, dur, fn) => {
    if (Deck.reduced()) { fn(to); return; }
    const t0 = performance.now();
    const f = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / dur)); fn(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };
  Deck.count = (root) => $$("[data-count]", root).forEach(el => {
    const dec = +(el.dataset.dec || 0);
    Deck.tween(0, +el.dataset.count, 1300, v => (el.textContent = Deck.num(v, dec)));
  });

  /* ---------- boot ---------- */
  Deck.start = () => {
    slides = $$(".slide");
    slides.forEach((s, i) => { (s.hasAttribute("data-backup") ? backs : mains).push(i); paintStep(s, 0); });
    const tile = (i, label) => {
      const b = document.createElement("button");
      b.dataset.i = i;
      b.innerHTML = `<b>${label}</b><span>${slides[i].dataset.title}</span>`;
      b.addEventListener("click", () => { closeOverlay(); go(i); });
      return b;
    };
    mains.forEach((i, k) => $("#ovMain").appendChild(tile(i, String(k + 1).padStart(2, "0"))));
    backs.forEach((i, k) => $("#ovBack").appendChild(tile(i, slides[i].dataset.code || `L${k + 1}`)));
    $("#prevBtn").addEventListener("click", prev);
    $("#nextBtn").addEventListener("click", next);
    $("#fsBtn").addEventListener("click", toggleFS);
    $("#ovBtn").addEventListener("click", () => openOverlay($("#overview")));
    $("#helpBtn").addEventListener("click", () => openOverlay($("#help")));
    $("#ovClose").addEventListener("click", closeOverlay);
    $("#helpClose").addEventListener("click", closeOverlay);
    $("#help").addEventListener("click", (e) => { if (e.target === $("#help")) closeOverlay(); });
    fit();
    const h = fromHash();
    go(h ? h.i : mains[0], h ? h.step : 0);
    wake();
  };
})();
