/* =========================================================
   Store: state + localStorage + SRS + pelacak waktu + metrik
   Semua progres tersimpan di browser (localStorage).
   Gunakan Pengaturan → Ekspor untuk backup / pindah perangkat.
   ========================================================= */
App.store = (function () {
  const KEY = "hsk-tracker-v1";
  const SKILLS = HSK.skills.map((s) => s.id);
  const u = App.u;

  const fresh = () => ({
    version: SCHEMA_VERSION,
    created: u.dayKey(),
    settings: { dailyGoal: 30, ttsRate: 0.8, voiceURI: "", showPinyin: true, examDate: "", theme: "auto", reverseCards: false, missionHints: true },
    days: {},        // "YYYY-MM-DD": { sec:{skill:detik}, flags:{}, reviews:0, newWords:0 }
    units: {},       // unitId: { vocab:{done}, grammar:{best,done}, reading:{...}, ... }
    srs: {},         // hanzi: { ef, int, reps, due, lapses, added, last }
    phase0: {},      // (lama, tidak dipakai lagi — Fase 0 kini halaman Acuan)
    missions: {},    // missionId: { done, best, attempts, at }
    writing: {},     // karakter: { passed, mistakes, at }
    speaking: {},    // teks: skor terbaik (0..100)
    log: []          // { id, date, skill, min, note }
  });

  /* ---------- skema: versi, migrasi, normalisasi ----------
     Naikkan SCHEMA_VERSION dan tambahkan langkah di MIGRATIONS setiap kali bentuk data berubah.
     normalize() menjamin tipe setiap bagian, sehingga data rusak/impor lama tidak membuat aplikasi crash. */
  const SCHEMA_VERSION = 2;
  const MIGRATIONS = {
    // v1 → v2: tidak ada perubahan bentuk; hanya mulai mencatat versi skema dengan benar.
    1: (o) => o
  };
  const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);
  function migrate(obj) {
    let v = Number.isInteger(obj.version) ? obj.version : 1;
    if (v > SCHEMA_VERSION) throw new Error(`Data dari versi aplikasi yang lebih baru (skema ${v}). Perbarui halaman.`);
    while (v < SCHEMA_VERSION) { obj = (MIGRATIONS[v] || ((o) => o))(obj); v++; }
    obj.version = SCHEMA_VERSION;
    return obj;
  }
  function normalize(raw) {
    if (!isObj(raw)) throw new Error("Format data tidak dikenali");
    const base = fresh(), o = migrate(Object.assign({}, raw));
    for (const k of ["days", "units", "srs", "phase0", "missions", "writing", "speaking"]) if (!isObj(o[k])) o[k] = base[k];
    if (!Array.isArray(o.log)) o.log = [];
    o.log = o.log.filter((l) => isObj(l) && typeof l.date === "string" && Number.isFinite(+l.min));
    for (const [hz, c] of Object.entries(o.srs)) if (!isObj(c) || typeof c.due !== "string") delete o.srs[hz];
    for (const d of Object.values(o.days)) if (isObj(d)) { if (!isObj(d.sec)) d.sec = {}; if (!isObj(d.flags)) d.flags = {}; }
    for (const k of Object.keys(o.days)) if (!isObj(o.days[k])) delete o.days[k];
    o.settings = Object.assign(base.settings, isObj(o.settings) ? o.settings : {});
    if (typeof o.created !== "string") o.created = base.created;
    return Object.assign(base, o);
  }

  /* ---------- muat (dengan cadangan bila data rusak) ---------- */
  let loadProblem = null;
  function load() {
    const txt = localStorage.getItem(KEY);
    if (!txt) return fresh();
    try { return normalize(JSON.parse(txt)); }
    catch (e) {
      // Jangan pernah menimpa data yang tidak terbaca: simpan salinannya dulu.
      const bak = `${KEY}.rusak-${Date.now()}`;
      try { localStorage.setItem(bak, txt); } catch (_) { /* penyimpanan penuh: biarkan data asli utuh */ }
      loadProblem = `Data progres tidak terbaca (${e.message}). Salinannya disimpan sebagai "${bak}".`;
      console.error(loadProblem);
      return fresh();
    }
  }
  let S = load();

  let saveT, quotaWarned = false;
  function doSave() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); quotaWarned = false; }
    catch (e) {
      console.error("Gagal menyimpan progres", e);
      if (!quotaWarned) { quotaWarned = true; u.toast("Progres GAGAL disimpan: penyimpanan browser penuh. Ekspor data di Pengaturan.", 6000); }
    }
  }
  function save(now) {
    clearTimeout(saveT);
    if (now) doSave(); else saveT = setTimeout(doSave, 400);
  }

  /* Sinkron antar tab: bila tab lain menyimpan progres, pakai versi terbarunya
     supaya tab ini tidak menimpanya dengan data basi. */
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY || e.newValue == null) return;
    try { clearTimeout(saveT); S = normalize(JSON.parse(e.newValue)); App.onExternalChange && App.onExternalChange(); }
    catch (err) { console.warn("Abaikan perubahan dari tab lain yang tidak terbaca", err); }
  });

  /* ---------- hari ---------- */
  function day(k = u.dayKey()) {
    if (!S.days[k]) S.days[k] = { sec: {}, flags: {}, reviews: 0, newWords: 0 };
    return S.days[k];
  }
  function daySeconds(k) {
    const d = S.days[k]; let t = 0;
    if (d) for (const s in d.sec) t += d.sec[s];
    for (const l of S.log) if (l.date === k) t += l.min * 60;
    return t;
  }
  function daySkillSeconds(k) {
    const out = Object.fromEntries(SKILLS.map((s) => [s, 0]));
    const d = S.days[k];
    if (d) for (const s in d.sec) if (s in out) out[s] += d.sec[s];
    for (const l of S.log) if (l.date === k && l.skill in out) out[l.skill] += l.min * 60;
    return out;
  }
  const MASTER_DAYS = 21; // kata "dikuasai" bila interval review ≥ 21 hari
  const ACTIVE_MIN = 5; // menit minimum agar hari dihitung aktif
  function isActive(k) { return daySeconds(k) >= ACTIVE_MIN * 60; }
  function streak() {
    let k = u.dayKey(), n = 0;
    if (!isActive(k)) k = u.addDays(k, -1);
    while (isActive(k)) { n++; k = u.addDays(k, -1); }
    return n;
  }
  function longestStreak() {
    const keys = new Set([...Object.keys(S.days), ...S.log.map((l) => l.date)]);
    let best = 0;
    for (const k of keys) {
      if (!isActive(k) || isActive(u.addDays(k, -1))) continue;
      let n = 0, c = k; while (isActive(c)) { n++; c = u.addDays(c, 1); }
      best = Math.max(best, n);
    }
    return best;
  }
  function flag(name, val = true) { day().flags[name] = val; save(); }
  function incFlag(name, by = 1) { const f = day().flags; f[name] = (f[name] || 0) + by; save(); }

  /* ---------- pelacak waktu otomatis ---------- */
  const tracker = { skill: null, lastInput: Date.now() };
  ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"].forEach((ev) =>
    window.addEventListener(ev, () => { tracker.lastInput = Date.now(); }, { passive: true }));
  const IDLE_MS = 90 * 1000;
  let tickCount = 0;
  setInterval(() => {
    if (!tracker.skill || document.hidden) return;
    if (Date.now() - tracker.lastInput > IDLE_MS && !App.audio?.busy()) return;
    const d = day(); d.sec[tracker.skill] = (d.sec[tracker.skill] || 0) + 1;
    if (++tickCount % 10 === 0) save();   // simpan tiap ±10 detik waktu aktif
    App.onTick && App.onTick();
  }, 1000);
  function track(skill) { tracker.skill = skill; tracker.lastInput = Date.now(); }

  /* ---------- unit ---------- */
  function unit(id) { if (!S.units[id]) S.units[id] = {}; return S.units[id]; }
  function skillState(id, sk) { const x = unit(id); if (!x[sk]) x[sk] = { done: false, best: 0, attempts: 0 }; return x[sk]; }
  function recordSkill(id, sk, score, passMark = 0.8) {
    const st = skillState(id, sk);
    st.attempts++; st.best = Math.max(st.best, score);
    const wasDone = st.done;
    if (score >= passMark) st.done = true;
    if (st.done && !st.at) st.at = u.dayKey();
    save();
    return !wasDone && st.done;
  }
  function unitProgress(id) {
    const x = S.units[id] || {};
    return SKILLS.map((sk) => !!(x[sk] && x[sk].done));
  }
  const unitDone = (id) => unitProgress(id).every(Boolean);

  /* ---------- misi harian ---------- */
  function missionState(id) { if (!S.missions) S.missions = {}; return S.missions[id] || null; }
  const missionDone = (id) => !!(missionState(id) && missionState(id).done);
  function recordMission(id, score, passMark = 0.8) {
    if (!S.missions) S.missions = {};
    const st = S.missions[id] || (S.missions[id] = { done: false, best: 0, attempts: 0 });
    st.attempts++; st.best = Math.max(st.best, score);
    const was = st.done;
    if (score >= passMark) { st.done = true; if (!st.at) st.at = u.dayKey(); }
    save();
    return !was && st.done;
  }
  /* status grammar: "done" (misinya selesai / kuis grammar unit lulus), "partial", "none" */
  function grammarStatus(gid) {
    const D = App.data, m = D.missionOfGrammar[gid];
    const ust = (S.units[D.grammarUnit[gid]] || {}).grammar;
    if ((m && missionDone(m.id)) || (ust && ust.done)) return "done";
    if ((m && missionState(m.id)) || (ust && ust.attempts)) return "partial";
    return "none";
  }
  function grammarDoneCount() { return Object.keys(App.data.grammarById).filter((g) => grammarStatus(g) === "done").length; }
  /* status kata: "none" | "learning" | "mastered" */
  function wordStatus(hz) { const c = S.srs[hz]; return !c ? "none" : c.int >= MASTER_DAYS ? "mastered" : "learning"; }

  /* ---------- SRS (SM-2 disederhanakan) ---------- */
  function addToSRS(hz) {
    if (S.srs[hz]) return false;
    S.srs[hz] = { ef: 2.5, int: 0, reps: 0, due: u.dayKey(), lapses: 0, added: u.dayKey(), last: null };
    day().newWords++;
    save();
    return true;
  }
  /* grade: 0 Lagi, 1 Sulit, 2 Bisa, 3 Mudah */
  function preview(card, g) {
    let { ef, int, reps } = card;
    if (g === 0) return { ef: Math.max(1.3, ef - 0.2), int: 0, reps: 0 };
    reps += 1;
    if (reps === 1) int = [0, 1, 1, 3][g];
    else if (reps === 2) int = [0, 2, 3, 6][g];
    else int = Math.max(int + 1, Math.round(int * ef * [0, 0.6, 1, 1.35][g]));
    ef = u.clamp(ef + [0, -0.15, 0, 0.15][g], 1.3, 3.0);
    return { ef, int, reps };
  }
  function grade(hz, g) {
    const c = S.srs[hz]; if (!c) return;
    const r = preview(c, g);
    Object.assign(c, r, { due: u.addDays(u.dayKey(), r.int), last: u.dayKey() });
    if (g === 0) c.lapses++;
    day().reviews++;
    save();
  }
  function dueCards() {
    const today = u.dayKey();
    return Object.entries(S.srs).filter(([, c]) => c.due <= today).map(([hz]) => hz);
  }
  function vocabStats() {
    const all = Object.values(S.srs);
    return {
      learning: all.length,
      mastered: all.filter((c) => c.int >= MASTER_DAYS).length,
      young: all.filter((c) => c.int < MASTER_DAYS).length,
      due: dueCards().length
    };
  }

  /* ---------- metrik penguasaan per skill (0..1) untuk HSK 1 ---------- */
  function mastery() {
    const D = App.data, n = D.units.length;
    let vocab = 0;
    for (const w of D.words) { const c = S.srs[w.hz]; if (c) vocab += c.int >= MASTER_DAYS ? 1 : 0.25 + 0.75 * (c.int / MASTER_DAYS); }
    vocab /= D.words.length;
    let grammar = 0;
    for (const un of D.units) {
      const st = (S.units[un.id] || {}).grammar;
      for (const g of un.grammar) {
        const m = D.missionOfGrammar[g.id], ms = m && missionState(m.id);
        grammar += grammarStatus(g.id) === "done" ? 1 : Math.max(st ? st.best * 0.5 : 0, ms ? ms.best * 0.5 : 0);
      }
    }
    grammar /= D.grammarCount;
    const avg = (sk) => D.units.reduce((s, un) => { const st = (S.units[un.id] || {})[sk]; return s + (st ? (st.done ? 1 : st.best * 0.5) : 0); }, 0) / n;
    const passed = Object.values(S.writing).filter((w) => w.passed).length;
    return {
      vocab, grammar,
      reading: avg("reading"),
      listening: avg("listening"),
      speaking: avg("speaking"),
      writing: Math.min(1, passed / D.charCount)
    };
  }

  /* ---------- log manual ---------- */
  function addLog(entry) { S.log.push(Object.assign({ id: Date.now() + Math.random().toString(16).slice(2, 6) }, entry)); save(); }
  function removeLog(id) { S.log = S.log.filter((l) => l.id !== id); save(); }

  /* ---------- ekspor / impor ---------- */
  function exportJSON() { return JSON.stringify(S, null, 1); }
  function importJSON(text) {
    const obj = JSON.parse(text);
    if (!isObj(obj) || !obj.version) throw new Error("Format file tidak dikenali");
    S = normalize(obj);
    save(true);
  }
  function reset() { S = fresh(); save(true); }

  window.addEventListener("beforeunload", () => save(true));
  document.addEventListener("visibilitychange", () => { if (document.hidden) save(true); });

  return {
    get state() { return S; }, save, SCHEMA_VERSION, normalize, get loadProblem() { return loadProblem; }, SKILLS, day, daySeconds, daySkillSeconds, isActive, streak, longestStreak, flag, incFlag,
    track, unit, skillState, recordSkill, unitProgress, unitDone,
    missionState, missionDone, recordMission, grammarStatus, grammarDoneCount, wordStatus,
    addToSRS, grade, preview, dueCards, vocabStats, MASTER_DAYS, mastery,
    addLog, removeLog, exportJSON, importJSON, reset, ACTIVE_MIN
  };
})();
