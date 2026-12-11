/* =========================================================
   Audio: Text-to-Speech (Mandarin), pengenalan suara, deteksi nada
   - TTS memakai suara zh-CN bawaan browser/OS (terbaik: Microsoft Edge
     "Xiaoxiao Online (Natural)" atau Chrome "Google 普通话").
   - Cadangan: bila tidak ada suara zh (mis. BrowserOS, Firefox, Windows tanpa
     paket suara) atau suara lokal gagal, audio online diputar dari /api/tts.
   - Pengenalan suara: Chrome / Edge (webkitSpeechRecognition).
   ========================================================= */
App.audio = (function () {
  const synth = window.speechSynthesis;
  let voices = [], speaking = false;

  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices().filter((v) => /^zh|cmn/i.test(v.lang));
    // urutkan: zh-CN + suara natural/online di depan
    const score = (v) => (/zh[-_]CN/i.test(v.lang) ? 4 : 0) + (/natural|online|xiaoxiao|yunxi|google/i.test(v.name) ? 2 : 0) - (/HK|TW|yue/i.test(v.lang + v.name) ? 3 : 0);
    voices.sort((a, b) => score(b) - score(a));
  }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }

  const ONLINE = "online"; // nilai khusus settings.voiceURI = paksa audio online
  function pickVoice() {
    const uri = App.store.state.settings.voiceURI;
    return voices.find((v) => v.voiceURI === uri) || voices[0] || null;
  }
  /* audio online dipakai bila dipilih manual, atau browser tidak punya suara zh */
  const useOnline = () => App.store.state.settings.voiceURI === ONLINE || !synth || !voices.length;

  /* ---------- audio online (cadangan): /api/tts di Vercel, lalu langsung ke Google ---------- */
  let player = null, playToken = 0, speakId = 0;
  const onlineSrcs = (q) => [
    "/api/tts?q=" + encodeURIComponent(q),
    "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&q=" + encodeURIComponent(q),
  ];
  function chunks(text) {
    // potong per tanda baca agar tiap potongan ≤ 180 karakter
    const parts = text.match(/[^。！？!?；;，,]+[。！？!?；;，,]?/g) || [text];
    const out = []; let cur = "";
    for (const p of parts) { if ((cur + p).length > 180 && cur) { out.push(cur); cur = ""; } cur += p; }
    if (cur) out.push(cur);
    return out;
  }
  function playOne(q, rate, token) {
    return new Promise((resolve) => {
      const srcs = onlineSrcs(q); let i = 0;
      const next = () => {
        if (token !== playToken) return resolve(false);
        if (i >= srcs.length) return resolve(null); // semua sumber gagal
        const a = new Audio(); player = a;
        a.preservesPitch = true;
        a.onended = () => resolve(true);
        a.onpause = () => { if (token !== playToken) resolve(false); }; // dihentikan oleh stop()
        a.onerror = () => { i++; next(); };
        a.src = srcs[i];
        a.playbackRate = Math.max(0.5, Math.min(1.5, rate / 0.9)); // 0.8 di pengaturan ≈ sedikit pelan
        a.play().catch(() => { i++; next(); });
      };
      next();
    });
  }
  async function speakOnline(text, rate) {
    const token = ++playToken;
    for (const q of chunks(text)) {
      const ok = await playOne(q, rate, token);
      if (ok === null) { App.u.toast("Audio online gagal dimuat. Cek koneksi internet."); break; }
      if (!ok) break; // dihentikan
    }
  }

  function speakLocal(text, rate) {
    return new Promise((resolve) => {
      synth.cancel();
      const ut = new SpeechSynthesisUtterance(text);
      ut.lang = "zh-CN";
      const v = pickVoice(); if (v) ut.voice = v;
      ut.rate = rate;
      let started = false;
      ut.onstart = () => { started = true; };
      ut.onend = () => resolve(true);
      // suara gagal (mis. suara Google offline) -> pakai audio online
      ut.onerror = (e) => resolve(started || e.error === "interrupted" || e.error === "canceled");
      synth.speak(ut);
    });
  }

  /* bicara; kembalikan Promise saat selesai */
  async function speak(text, opts = {}) {
    text = App.u.cleanZh(text);
    const rate = opts.rate || App.store.state.settings.ttsRate || 0.8;
    stop();
    const id = ++speakId;
    speaking = true;
    try {
      const ok = useOnline() ? false : await speakLocal(text, rate);
      if (!ok && id === speakId) await speakOnline(text, rate);
    } finally { if (id === speakId) speaking = false; }
  }
  function stop() {
    synth && synth.cancel();
    playToken++;
    if (player) { player.pause(); player = null; }
    speaking = false;
  }

  /* ---------- pengenalan suara ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canRecognize = !!SR;
  let listening = false;
  function recognize({ timeout = 8000 } = {}) {
    return new Promise((resolve, reject) => {
      if (!SR) return reject(new Error("unsupported"));
      const r = new SR();
      r.lang = "zh-CN"; r.interimResults = false; r.maxAlternatives = 5;
      let done = false;
      const finish = (val, err) => { if (done) return; done = true; listening = false; clearTimeout(t); try { r.stop(); } catch (e) {} err ? reject(err) : resolve(val); };
      r.onresult = (e) => {
        const alts = Array.from(e.results[0]).map((a) => a.transcript);
        finish(alts);
      };
      r.onerror = (e) => finish(null, new Error(e.error || "error"));
      r.onend = () => finish([]);
      const t = setTimeout(() => finish([]), timeout);
      listening = true;
      r.start();
    });
  }

  /* ---------- deteksi pitch (autokorelasi) untuk Tone Scope ---------- */
  async function recordPitch(ms = 1600, onFrame) {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctx.createMediaStreamSource(stream);
    const an = ctx.createAnalyser(); an.fftSize = 2048;
    src.connect(an);
    const buf = new Float32Array(an.fftSize);
    const pts = []; const t0 = performance.now();
    listening = true;
    await new Promise((res) => {
      function step() {
        const t = performance.now() - t0;
        an.getFloatTimeDomainData(buf);
        const f = autoCorrelate(buf, ctx.sampleRate);
        pts.push({ t, f: f > 60 && f < 600 ? f : null });
        onFrame && onFrame(pts);
        if (t < ms) requestAnimationFrame(step); else res();
      }
      step();
    });
    listening = false;
    stream.getTracks().forEach((tr) => tr.stop());
    ctx.close();
    return pts;
  }
  function autoCorrelate(buf, sr) {
    let rms = 0; for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / buf.length);
    if (rms < 0.012) return -1; // terlalu pelan = diam
    const n = buf.length, c = new Float32Array(n);
    for (let lag = 0; lag < n / 2; lag++) { let s = 0; for (let i = 0; i < n / 2; i++) s += buf[i] * buf[i + lag]; c[lag] = s; }
    let d = 0; while (d < n / 2 - 1 && c[d] > c[d + 1]) d++;
    let maxV = -1, maxP = -1;
    for (let i = d; i < n / 2; i++) if (c[i] > maxV) { maxV = c[i]; maxP = i; }
    if (maxP <= 0) return -1;
    const x1 = c[maxP - 1] || 0, x2 = c[maxP], x3 = c[maxP + 1] || 0;
    const a = (x1 + x3 - 2 * x2) / 2, b = (x3 - x1) / 2;
    const T0 = a ? maxP - b / (2 * a) : maxP;
    return sr / T0;
  }

  return { speak, stop, recognize, canRecognize, recordPitch, ONLINE, usingOnline: useOnline, get voices() { return voices; }, busy: () => speaking || listening, reloadVoices: loadVoices };
})();

/* Delegasi global: elemen dengan data-say="…" akan dibacakan saat diklik */
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-stroke], .stroke-box")) return; // ditangani App.strokes
  const el = e.target.closest("[data-say]");
  if (!el) return;
  e.stopPropagation();
  App.audio.speak(el.dataset.say, el.dataset.rate ? { rate: +el.dataset.rate } : {});
}, true);
