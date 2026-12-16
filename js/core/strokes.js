/* =========================================================
   Animasi guratan (urutan goresan) untuk setiap kosakata
   - Memakai Hanzi Writer (CDN) + data goresan Make Me a Hanzi.
   - App.strokes.mount(el, hz, py, opts): animasi sebaris karakter.
     Tiap karakter diberi warna nadanya, dianimasikan berurutan.
   - App.strokes.open(hz): jendela pop-up besar (dipanggil dari
     tombol mana pun yang punya atribut data-stroke="kata").
   ========================================================= */
App.strokes = (function () {
  const u = App.u;
  let loading = null;

  function load() {
    if (window.HanziWriter) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.3/dist/hanzi-writer.min.js";
      s.onload = res;
      s.onerror = () => { loading = null; rej(new Error("offline")); };
      document.head.appendChild(s);
    });
    return loading;
  }

  const cssVar = (name, fb) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;

  /* nada per karakter (menangani 儿 erhua: ikut nada suku kata sebelumnya) */
  function charTones(hz, py) {
    const chars = [...hz], ss = py ? u.sylls(py) : [];
    let tones = chars.map(() => 5);
    if (chars.length === ss.length) tones = ss.map(u.toneOf);
    else if (chars.length === ss.length + 1 && hz.endsWith("儿")) { tones = ss.map(u.toneOf); tones.push(tones[tones.length - 1]); }
    return chars.map((c, i) => ({ c, tone: tones[i], py: chars.length === ss.length ? ss[i] : "" }));
  }

  const GRID = (s) => `<svg class="grid-bg" viewBox="0 0 ${s} ${s}"><g stroke="var(--line)" stroke-dasharray="4 4">
    <line x1="0" y1="0" x2="${s}" y2="${s}"/><line x1="${s}" y1="0" x2="0" y2="${s}"/>
    <line x1="${s / 2}" y1="0" x2="${s / 2}" y2="${s}"/><line x1="0" y1="${s / 2}" x2="${s}" y2="${s / 2}"/></g></svg>`;

  /* Pasang animasi di el. opts: size, autoplay, slow, showPy, showCount
     Kembalikan { play(slow), ready } */
  function mount(el, hz, py, opts = {}) {
    const size = opts.size || 120;
    const items = charTones(hz, py || App.data.wordMap[hz]?.py || "").filter((x) => /[㐀-鿿]/.test(x.c));
    el.classList.add("stroke-row");
    el.innerHTML = items.map((x, i) => `<div class="stroke-cell">
        <div class="stroke-box" style="width:${size}px;height:${size}px" data-i="${i}" title="Klik untuk mengulang">${GRID(size)}<div class="sb-in"></div></div>
        ${opts.showPy !== false && x.py ? `<div class="stroke-py t${x.tone}">${u.esc(x.py)}</div>` : ""}
        ${opts.showCount ? `<div class="stroke-count small faint" data-cnt="${i}">…</div>` : ""}
      </div>`).join("");
    let writers = [], token = 0;

    async function play(slow = false) {
      const my = ++token;
      writers.forEach((w) => w.hideCharacter());
      for (const w of writers) {
        if (my !== token || !el.isConnected) return;
        w._options && (w._options.strokeAnimationSpeed = slow ? 0.5 : 1);
        await new Promise((res) => w.animateCharacter({ onComplete: res }));
        await new Promise((r) => setTimeout(r, 180));
      }
    }

    const ready = load().then(() => {
      if (!el.isConnected) return;
      const outline = cssVar("--line", "#ddd");
      writers = items.map((x, i) => {
        const box = el.querySelector(`.stroke-box[data-i="${i}"] .sb-in`);
        const color = cssVar(`--t${x.tone}`, "#333");
        const w = HanziWriter.create(box, x.c, {
          width: size, height: size, padding: Math.round(size * 0.07),
          showCharacter: false, showOutline: true, outlineColor: outline,
          strokeColor: color, strokeAnimationSpeed: opts.slow ? 0.5 : 1, delayBetweenStrokes: 160,
          onLoadCharDataSuccess: (d) => { const c = el.querySelector(`[data-cnt="${i}"]`); if (c) c.textContent = `${d.strokes.length} goresan`; },
          onLoadCharDataError: () => { box.innerHTML = `<div class="sb-err">${u.esc(x.c)}</div>`; },
        });
        w._hskColor = color;
        return w;
      });
      el.querySelectorAll(".stroke-box").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); play(); }));
      if (opts.autoplay !== false) play(opts.slow);
    }).catch(() => {
      el.innerHTML = `<p class="small faint">${u.ic("alert")} Animasi guratan butuh internet (Hanzi Writer dari CDN).</p>`;
    });
    return { play, ready };
  }

  /* ---------- pop-up ---------- */
  let returnFocus = null;
  function close() {
    const m = document.getElementById("strokeModal");
    if (!m) return;
    m.remove();
    document.removeEventListener("keydown", onKey);
    if (returnFocus && returnFocus.isConnected) returnFocus.focus();
    returnFocus = null;
  }
  /* Esc menutup; Tab berputar di dalam dialog (fokus tidak lari ke halaman di belakangnya) */
  function onKey(e) {
    if (e.key === "Escape") return close();
    if (e.key !== "Tab") return;
    const m = document.querySelector("#strokeModal .modal");
    const f = m ? [...m.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")].filter((x) => x.offsetParent) : [];
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function open(hz) {
    close();
    const w = App.data.wordMap[hz] || { hz, py: "", mean: "" };
    const n = [...hz].filter((c) => /[㐀-鿿]/.test(c)).length;
    const size = n <= 1 ? 220 : n === 2 ? 170 : n === 3 ? 130 : 105;
    const m = document.createElement("div");
    m.id = "strokeModal"; m.className = "modal-back";
    m.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="Urutan goresan ${u.esc(hz)}">
        <button class="modal-x" aria-label="Tutup">${u.ic("x")}</button>
        <div class="small faint">Urutan goresan dan bedah hanzi${w.unit ? `, Unit ${App.data.unitById[w.unit]?.no ?? ""}` : ""}</div>
        <div id="smRow"></div>
        <div style="text-align:center">${w.py ? u.pyHTML(w.py) : ""} ${w.mean ? `<span class="muted">: ${u.esc(w.mean)}</span>` : ""}</div>
        <div class="row" style="justify-content:center">
          <button class="btn sm" id="smPlay">${u.ic("replay")} Ulangi</button>
          <button class="btn sm" id="smSlow">${u.ic("slow")} Pelan</button>
          <button class="btn sm" data-say="${u.esc(hz)}">${u.ic("sound")} Dengar</button>
        </div>
        <p class="small faint" style="text-align:center;margin:0">Warna menunjukkan nada. Klik kotak untuk mengulang, lalu tiru dengan jari di udara atau tulis di kertas.</p>
        ${App.hanzi ? `<div class="modal-sec"><h3 style="margin:0 0 8px">Bedah hanzi (dari sumber data)</h3>${App.hanzi.breakdown(hz)}</div>` : ""}
      </div>`;
    returnFocus = document.activeElement;
    document.body.appendChild(m);
    m.querySelector(".modal-x").focus();
    const ctl = mount(m.querySelector("#smRow"), hz, w.py, { size, showCount: true });
    m.querySelector("#smPlay").onclick = () => ctl.play();
    m.querySelector("#smSlow").onclick = () => ctl.play(true);
    m.querySelector(".modal-x").onclick = close;
    m.addEventListener("click", (e) => { if (e.target === m) close(); });
    document.addEventListener("keydown", onKey);
    App.audio.speak(hz);
  }

  return { load, mount, open, close };
})();

/* Delegasi global: elemen dengan data-stroke="kata" membuka pop-up guratan */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-stroke]");
  if (!el) return;
  e.preventDefault(); e.stopPropagation();
  App.strokes.open(el.dataset.stroke);
}, true);
