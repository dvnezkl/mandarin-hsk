/* =========================================================
   Utilitas umum
   ========================================================= */
window.App = window.App || {};

App.u = (function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const sample = (arr, n) => shuffle(arr).slice(0, n);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- tanggal (zona waktu lokal) ---------- */
  function dayKey(d = new Date()) {
    const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), dd = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${dd}`;
  }
  function parseDay(k) { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); }
  function addDays(k, n) { const d = parseDay(k); d.setDate(d.getDate() + n); return dayKey(d); }
  function diffDays(a, b) { return Math.round((parseDay(b) - parseDay(a)) / 86400000); }
  const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  function fmtDay(k, long) {
    const d = parseDay(k);
    return long ? `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}` : `${d.getDate()} ${BULAN[d.getMonth()]}`;
  }
  function fmtMin(sec) {
    const m = Math.round(sec / 60);
    if (m === 0 && sec > 0) return "<1 mnt";
    if (m < 60) return `${m} mnt`;
    return `${Math.floor(m / 60)} j ${m % 60} mnt`;
  }

  /* ---------- pinyin & nada ---------- */
  const TONE_MAP = {};
  ["āēīōūǖĀĒĪŌŪǕ", "áéíóúǘÁÉÍÓÚǗ", "ǎěǐǒǔǚǍĚǏǑǓǙ", "àèìòùǜÀÈÌÒÙǛ"].forEach((s, i) => { for (const c of s) TONE_MAP[c] = i + 1; });
  function toneOf(syl) { for (const c of syl) if (TONE_MAP[c]) return TONE_MAP[c]; return 5; }
  function stripTone(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ü/g, "ü").normalize("NFC"); }
  const sylls = (py) => py.trim().split(/\s+/);

  /* Pinyin berwarna (suku kata digabung) */
  function pyHTML(py) {
    return `<span class="py">${sylls(py).map((s) => `<span class="t${toneOf(s)}">${esc(s)}</span>`).join("")}</span>`;
  }
  /* Hanzi berwarna sesuai nada tiap suku kata */
  function hzHTML(hz, py) {
    const chars = [...hz], ss = sylls(py);
    let tones = null;
    if (chars.length === ss.length) tones = ss.map(toneOf);
    else if (chars.length === ss.length + 1 && hz.endsWith("儿")) { tones = ss.map(toneOf); tones.push(tones[tones.length - 1]); }
    if (!tones) return `<span class="zh">${esc(hz)}</span>`;
    return `<span class="zh">${chars.map((c, i) => `<span class="t${tones[i]}">${esc(c)}</span>`).join("")}</span>`;
  }
  const joinPy = (py) => sylls(py).join("");
  const cleanZh = (s) => s.replace(/\s+/g, "");
  const onlyHan = (s) => (s.match(/[㐀-鿿]/g) || []).join("");

  /* Kemiripan string (0..1) — Levenshtein per karakter */
  function similarity(a, b) {
    a = [...a]; b = [...b];
    if (!a.length && !b.length) return 1;
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++)
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return 1 - dp[a.length][b.length] / Math.max(a.length, b.length);
  }

  /* ---------- UI ---------- */
  let toastT;
  function toast(msg, ms = 2200) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), ms);
  }
  function h(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function download(name, text, type = "application/json") {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  return { $, $$, esc, shuffle, sample, clamp, dayKey, parseDay, addDays, diffDays, fmtDay, fmtMin, HARI, BULAN,
    toneOf, stripTone, sylls, pyHTML, hzHTML, joinPy, cleanZh, onlyHan, similarity, toast, h, download };
})();

/* ---------- indeks data turunan ---------- */
App.data = (function () {
  const units = HSK.units.slice().sort((a, b) => a.level - b.level || a.no - b.no);
  const words = [];           // {hz, py, mean, pos, unit}
  const wordMap = {};
  const unitChars = {};       // karakter baru per unit (untuk menulis)
  const seen = new Set();
  for (const u of units) {
    unitChars[u.id] = [];
    for (const [hz, py, mean, pos] of u.words) {
      const w = { hz, py, mean, pos, unit: u.id };
      words.push(w); wordMap[hz] = w;
      for (const c of hz) if (/[㐀-鿿]/.test(c) && !seen.has(c)) { seen.add(c); unitChars[u.id].push(c); }
    }
  }
  const unitById = Object.fromEntries(units.map((u) => [u.id, u]));
  const grammarCount = units.reduce((s, u) => s + u.grammar.length, 0);
  const charCount = seen.size;
  /* kata yang memuat karakter tertentu */
  function wordsWithChar(c) { return words.filter((w) => w.hz.includes(c)); }

  /* ---------- misi harian (penyajian berbasis masalah atas isi HSK yang sama) ---------- */
  const grammarById = {}, grammarUnit = {};
  for (const u of units) for (const g of u.grammar) { grammarById[g.id] = g; grammarUnit[g.id] = u.id; }
  const missions = (HSK.missions || []).map((m, i) => Object.assign({ no: i + 1 }, m));
  const missionById = {}, missionOfWord = {}, missionOfGrammar = {}, missionsOfUnit = {};
  for (const m of missions) {
    missionById[m.id] = m;
    (missionsOfUnit[m.unit] = missionsOfUnit[m.unit] || []).push(m);
    m.words.forEach((w) => { missionOfWord[w] = m; });
    m.grammar.forEach((g) => { missionOfGrammar[g] = m; });
    m.sentences = m.tasks.filter((t) => t[0] === "build").map((t) => ({ zh: t[2].replace(/\s+/g, ""), py: t[3], id: t[4] }));
  }
  /* contoh pemakaian kata dalam kalimat: [hanzi, pinyin, arti] */
  function exampleFor(hz) {
    const m = missionOfWord[hz];
    const hit = (zh) => zh.includes(hz);
    if (m) { const s = m.sentences.find((x) => hit(x.zh)); if (s) return [s.zh, s.py, s.id]; }
    for (const mm of missions) { const s = mm.sentences.find((x) => hit(x.zh)); if (s) return [s.zh, s.py, s.id]; }
    for (const u of units) {
      for (const g of u.grammar) for (const ex of g.examples) { const zh = ex[0].replace(/\s+/g, ""); if (hit(zh)) return [zh, ex[1], ex[2]]; }
      for (const l of u.dialogue.lines) if (hit(l[1])) return [l[1], l[2], l[3]];
    }
    return null;
  }
  return { units, words, wordMap, unitById, unitChars, grammarCount, charCount, wordsWithChar,
    grammarById, grammarUnit, missions, missionById, missionOfWord, missionOfGrammar, missionsOfUnit, exampleFor };
})();
