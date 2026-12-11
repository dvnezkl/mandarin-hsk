/* =========================================================
   Halaman: Lab Pinyin & Nada (Fase 0)
   Bagian: tones · quiz · scope · initials · finals · syllables · sandhi · hanzi
   ========================================================= */
App.views = App.views || {};
App.views.lab = (function () {
  const u = App.u, S = App.store, C = App.charts;

  function doneBtn(id) {
    const ok = S.state.phase0[id];
    return `<button class="btn sm ${ok ? "good" : ""}" data-p0="${id}">${ok ? "✓ Selesai" : "Tandai selesai"}</button>`;
  }

  function render(el, params) {
    S.track("listening");
    const sec = [
      ["tones", "🎵 Nada"], ["quiz", "🎯 Kuis Nada"], ["scope", "📈 Tone Scope"], ["initials", "🔤 Inisial"],
      ["finals", "🔡 Final"], ["syllables", "🧮 Tabel"], ["sandhi", "🔁 Perubahan Nada"], ["hanzi", "🖌️ Dasar Hanzi"]
    ];
    el.innerHTML = `
      <div class="page-head"><div><h1>🎵 Lab Pinyin & Nada <span class="pill">Fase 0</span></h1>
        <p>Pinyin = sistem tulisan Latin untuk bunyi Mandarin. Satu suku kata = <b>inisial + final + nada</b>. Kuasai ini dulu sebelum HSK 1.</p></div></div>
      <div class="tabs" style="position:sticky;top:0;background:var(--bg);z-index:5">${sec.map(([a, n]) => `<button class="tab" data-a="${a}">${n}</button>`).join("")}</div>

      <section id="sec-tones" class="card">
        <div class="card-title"><h2>🎵 0.1 — Empat Nada + Nada Netral</h2>${doneBtn("p0-tones")}</div>
        <div class="callout" style="margin-bottom:14px">Mandarin adalah bahasa <b>tonal</b>: tinggi-rendah suara mengubah arti. <span class="zh">妈 mā</span> (ibu) ≠ <span class="zh">马 mǎ</span> (kuda) ≠ <span class="zh">骂 mà</span> (memarahi). Anggap nada sebagai bagian dari ejaan, bukan hiasan.</div>
        <div class="tone-cards">${HSK.tones.map((t) => `<div class="tone-card">${C.toneContour(t.chao, { cls: t.color })}
          <div class="mk t${t.n}">${t.mark}</div><b class="small">${t.name}</b><p class="small muted" style="margin:4px 0 0">${t.tip}</p></div>`).join("")}</div>
        <p class="small faint" style="margin-top:8px">Grafik: sumbu-y = tinggi suara (skala Chao 1–5, 5 = tertinggi), sumbu-x = waktu.</p>
        <h3 style="margin-top:16px">Dengarkan & bandingkan: suku kata sama, nada beda</h3>
        <div class="tbl-wrap"><table class="tbl">${HSK.toneSets.map((s) => `<tr><td><b>${s.base}</b></td>${s.chars.map((c, i) => `<td><button class="sound" data-say="${c}" style="width:100%">
          <span><b class="t${i + 1}">${s.py[i]}</b><span class="zh">${c}</span></span><small>${s.mean[i]}</small></button></td>`).join("")}
          <td><button class="btn sm" data-seq="${s.chars.join("")}">▶ 1-2-3-4</button></td></tr>`).join("")}</table></div>
      </section>

      <section id="sec-quiz" class="card">
        <div class="card-title"><h2>🎯 Kuis Nada</h2><span class="small muted">Lulus ≥ 80% → Fase 0.1 selesai</span></div>
        <div id="tq"><p class="muted">10 soal: 7 suku kata tunggal + 3 kata dua suku kata dari kosakata HSK 1. Jawab dengan tombol <kbd>1</kbd>–<kbd>4</kbd>.</p>
          <button class="btn primary" id="tqStart">Mulai kuis nada</button></div>
      </section>

      <section id="sec-scope" class="card">
        <div class="card-title"><h2>📈 Tone Scope — lihat nada suaramu</h2></div>
        <p class="muted">Seperti osiloskop untuk nada: rekam suaramu, lalu bandingkan kontur pitch (garis tebal) dengan target (garis putus-putus). Ini alat bantu visual — bentuk kurva yang penting, bukan tinggi absolut.</p>
        <div class="row" style="margin-bottom:10px">
          <select id="scTarget">${HSK.toneSets.flatMap((s) => s.chars.map((c, i) => `<option value="${c}|${s.py[i]}">${c} ${s.py[i]} (nada ${i + 1})</option>`)).join("")}
            ${App.data.words.filter((w) => [...w.hz].length === 2 && w.py.split(" ").length === 2).slice(0, 80).map((w) => `<option value="${w.hz}|${w.py}">${w.hz} ${w.py}</option>`).join("")}</select>
          <button class="btn" id="scPlay">🔊 Dengar target</button>
          <button class="btn primary" id="scRec">🎙️ Rekam (2 detik)</button></div>
        <canvas class="scope" id="scope" width="900" height="260"></canvas>
        <p class="small faint" id="scMsg" style="margin-top:6px">Butuh izin mikrofon. Ucapkan setelah tombol berwarna merah, cukup keras & jelas.</p>
      </section>

      <section id="sec-initials" class="card">
        <div class="card-title"><h2>🔤 0.2 — Inisial (声母, bunyi awal)</h2>${doneBtn("p0-initials")}</div>
        <div class="callout info" style="margin-bottom:12px">Pasangan kunci: <b>b/p, d/t, g/k</b> dibedakan oleh <b>hembusan udara</b> (taruh tisu di depan mulut — p/t/k membuat tisu bergerak). Kelompok <b>zh ch sh r</b> = lidah digulung; <b>z c s</b> = lidah datar; <b>j q x</b> = lidah rendah, bibir tersenyum.</div>
        <div class="sound-grid">${HSK.initials.map((x) => `<button class="sound" data-say="${x.ex}"><span><b>${x.p}</b><span class="zh">${x.ex}</span> <span class="small muted">${x.py}</span></span><small>${x.tip}</small></button>`).join("")}</div>
      </section>

      <section id="sec-finals" class="card">
        <div class="card-title"><h2>🔡 0.3 — Final (韵母, bunyi akhir)</h2>${doneBtn("p0-finals")}</div>
        <div class="callout info" style="margin-bottom:12px">Aturan tulis: suku kata tanpa inisial memakai <b>y/w</b> (i → yi, u → wu, ü → yu, ia → ya, ua → wa). Setelah <b>j q x y</b>, <b>ü ditulis u</b> (ju = jü). Bedakan <b>-n</b> (lidah di gusi) vs <b>-ng</b> (pangkal lidah, seperti "ng").</div>
        <div class="sound-grid">${HSK.finals.map((x) => `<button class="sound" data-say="${x.ex}"><span><b>${x.p}</b><span class="zh">${x.ex}</span> <span class="small muted">${x.py}</span></span>${x.tip ? `<small>${x.tip}</small>` : ""}</button>`).join("")}</div>
      </section>

      <section id="sec-syllables" class="card">
        <div class="card-title"><h2>🧮 Tabel suku kata (lookup table)</h2><span class="small muted">≈ 400 kombinasi valid · klik untuk melihat dekomposisi</span></div>
        <p class="small muted" id="sylInfo">Setiap suku kata = inisial × final. Tidak semua kombinasi ada — tabel ini adalah ruang solusi lengkapnya.</p>
        <div class="tbl-wrap"><table class="tbl syl-table">${Object.entries(HSK.syllables).map(([ini, list]) => `<tr><td>${ini}</td><td>${list.split(" ").map((s) => `<span data-syl="${s}" data-ini="${ini}" style="cursor:pointer">${s}</span>`).join("")}</td></tr>`).join("")}</table></div>
      </section>

      <section id="sec-sandhi" class="card">
        <div class="card-title"><h2>🔁 0.4 — Perubahan Nada (变调)</h2>${doneBtn("p0-sandhi")}</div>
        <p class="muted">Aturan otomatis saat berbicara — seperti "compiler optimization": tulisan pinyin di kamus tetap nada asli, tetapi pengucapannya berubah.</p>
        <div class="grid g2">${HSK.sandhi.map((r) => `<div class="card" style="margin:0"><h3>${r.rule}</h3><p class="small muted">${r.desc}</p>
          ${r.ex.map((e) => `<div class="ex-line"><button class="icon-btn" data-say="${e[0]}">🔊</button><div><span class="zh" style="font-size:1.2rem">${e[0]}</span> <span class="small">${e[1]}</span> <b class="small" style="color:var(--accent)">${e[2]}</b></div></div>`).join("")}</div>`).join("")}</div>
      </section>

      <section id="sec-hanzi" class="card">
        <div class="card-title"><h2>🖌️ 0.5 — Dasar Hanzi: Goresan & Radikal</h2>${doneBtn("p0-hanzi")}</div>
        <p class="muted">Hanzi bukan gambar acak — ia dibangun dari <b>goresan</b> (stroke) → <b>komponen/radikal</b> → <b>karakter</b>, seperti komponen → modul → sistem.</p>
        <h3>8 goresan dasar</h3>
        <div class="stroke-grid">${HSK.strokes.map((s) => `<div class="card"><svg viewBox="0 0 60 60" width="60" height="60">${`<path d="${s.path}"/>`}</svg><div class="zh"><b>${s.name}</b></div><div class="small muted">${s.desc}</div></div>`).join("")}</div>
        <h3 style="margin-top:16px">7 aturan urutan goresan</h3>
        <table class="tbl">${HSK.strokeRules.map((r, i) => `<tr><td>${i + 1}</td><td><b>${r[0]}</b></td><td class="zh">${r[1]}</td></tr>`).join("")}</table>
        <h3 style="margin-top:16px">20 radikal yang sering muncul di HSK 1</h3>
        <p class="small muted">Radikal memberi petunjuk makna. Contoh: semua karakter dengan 氵 berhubungan dengan air; 讠 dengan bicara.</p>
        <div class="tbl-wrap"><table class="tbl"><tr><th>Radikal</th><th>Pinyin</th><th>Makna</th><th>Contoh</th></tr>
          ${HSK.radicals.map((r) => `<tr><td class="zh" style="font-size:1.5rem;color:var(--accent)">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="zh" style="font-size:1.15rem">${r[3].split(" ").map((c) => `<span data-say="${c}" style="cursor:pointer;margin-right:8px">${c}</span>`).join("")}</td></tr>`).join("")}</table></div>
      </section>`;

    /* navigasi bagian */
    u.$$(".tabs .tab", el).forEach((b) => b.onclick = () => u.$(`#sec-${b.dataset.a}`, el).scrollIntoView({ behavior: "smooth", block: "start" }));
    if (params[0]) setTimeout(() => { const t = u.$(`#sec-${params[0]}`, el); t && t.scrollIntoView({ block: "start" }); }, 30);

    /* tandai selesai Fase 0 */
    u.$$("[data-p0]", el).forEach((b) => b.onclick = () => {
      const id = b.dataset.p0;
      if (id === "p0-tones" && !S.state.phase0[id]) { u.toast("Selesaikan Kuis Nada dengan skor ≥ 80% untuk menandai ini."); u.$("#sec-quiz", el).scrollIntoView({ behavior: "smooth" }); return; }
      S.state.phase0[id] = !S.state.phase0[id];
      if (S.state.phase0[id]) S.incFlag("skillDone");
      S.save(); b.className = `btn sm ${S.state.phase0[id] ? "good" : ""}`; b.textContent = S.state.phase0[id] ? "✓ Selesai" : "Tandai selesai";
      if (S.state.phase0[id]) u.toast("✅ Pelajaran Fase 0 selesai!");
    });

    /* putar urutan 4 nada */
    u.$$("[data-seq]", el).forEach((b) => b.onclick = async () => { for (const c of b.dataset.seq) { await App.audio.speak(c, { rate: 0.7 }); await new Promise((r) => setTimeout(r, 300)); } });

    /* tabel suku kata */
    u.$$("[data-syl]", el).forEach((sp) => sp.onclick = () => {
      const s = sp.dataset.syl, ini = sp.dataset.ini === "∅" ? "" : sp.dataset.ini;
      const fin = s.slice(ini.length);
      u.$("#sylInfo", el).innerHTML = `<b style="font-size:1.1rem">${s}</b> = ${ini ? `<span class="fx subj" style="padding:1px 8px">${ini}</span> + ` : "(tanpa inisial) "}<span class="fx obj" style="padding:1px 8px">${fin}</span> &nbsp;→ dengan 4 nada: ${["1", "2", "3", "4"].map((t) => `<span class="t${t}">${addTone(s, +t)}</span>`).join(" · ")}`;
    });

    toneQuiz(el);
    toneScope(el);
  }

  /* tambahkan tanda nada pada suku kata (aturan a/e > ou > vokal terakhir) */
  function addTone(s, t) {
    const marks = { a: "āáǎà", e: "ēéěè", i: "īíǐì", o: "ōóǒò", u: "ūúǔù", ü: "ǖǘǚǜ" };
    let idx = s.search(/[ae]/);
    if (idx < 0) idx = s.indexOf("ou");
    if (idx < 0) { for (let i = s.length - 1; i >= 0; i--) if (marks[s[i]]) { idx = i; break; } }
    if (idx < 0) return s;
    return s.slice(0, idx) + marks[s[idx]][t - 1] + s.slice(idx + 1);
  }

  /* ---------- kuis nada ---------- */
  function toneQuiz(el) {
    const area = u.$("#tq", el);
    const start = () => {
      S.track("listening");
      const singles = [
        ...App.data.words.filter((w) => [...w.hz].length === 1 && u.toneOf(w.py) <= 4).map((w) => ({ hz: w.hz, py: w.py })),
        ...HSK.toneSets.flatMap((s) => s.chars.map((c, i) => ({ hz: c, py: s.py[i] })))
      ];
      const doubles = App.data.words.filter((w) => [...w.hz].length === 2 && w.py.split(" ").length === 2 && w.py.split(" ").every((p) => u.toneOf(p) <= 4));
      const lbl = (n) => `<span class="t${n}" style="font-weight:700">Nada ${n}</span>`;
      const items = u.sample(singles, 7).map((w) => {
        const t = u.toneOf(w.py);
        return { type: "mcq", prompt: "Nada berapa yang kamu dengar?", say: w.hz, options: [1, 2, 3, 4].map((n) => `${lbl(n)} <span style="display:inline-block;width:60px;vertical-align:middle">${C.toneContour(HSK.tones[n - 1].chao, { w: 60, h: 30, cls: "t" + n, sw: 3 })}</span>`),
          answer: t - 1, explain: `<span class="zh">${w.hz}</span> ${u.pyHTML(w.py)}`, reviewText: `${w.hz} ${w.py} → nada ${t}` };
      });
      u.sample(doubles, 3).forEach((w) => {
        const tones = w.py.split(" ").map(u.toneOf), key = tones.join("-");
        const opts = new Set([key]);
        while (opts.size < 4) opts.add(`${1 + Math.floor(Math.random() * 4)}-${1 + Math.floor(Math.random() * 4)}`);
        const arr = u.shuffle([...opts]);
        items.push({ type: "mcq", prompt: "Kombinasi nada dua suku kata?", say: w.hz, options: arr.map((o) => o.split("-").map((n) => lbl(n)).join(" + ")), answer: arr.indexOf(key),
          explain: `<span class="zh">${w.hz}</span> ${u.pyHTML(w.py)} — ${u.esc(w.mean)}`, reviewText: `${w.hz} ${w.py} → ${key}` });
      });
      App.quiz.run(area, u.shuffle(items), { passMark: 0.8, onRetry: start, onFinish: (sc, pass) => {
        S.flag("toneQuiz");
        if (pass && !S.state.phase0["p0-tones"]) { S.state.phase0["p0-tones"] = true; S.incFlag("skillDone"); S.save(); u.toast("✅ Fase 0.1 (Nada) selesai!"); const b = u.$('[data-p0="p0-tones"]', el); if (b) { b.className = "btn sm good"; b.textContent = "✓ Selesai"; } }
        App.refreshChrome();
      } });
    };
    u.$("#tqStart", area).onclick = start;
  }

  /* ---------- tone scope ---------- */
  function targetContour(py) {
    const ss = py.split(" ").map(u.toneOf);
    const out = [];
    ss.forEach((t, i) => {
      let ch = HSK.tones[t - 1].chao;
      if (t === 3 && i < ss.length - 1) ch = ss[i + 1] === 3 ? [3, 5] : [2, 1];   // sandhi & nada 3 setengah
      out.push(ch);
    });
    return out;
  }
  function toneScope(el) {
    const cv = u.$("#scope", el), ctx = cv.getContext("2d"), sel = u.$("#scTarget", el), msg = (t) => u.$("#scMsg", el).textContent = t;
    const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
    const W = cv.width, H = cv.height, pad = 30;
    const yOf = (v) => H - pad - ((v - 1) / 4) * (H - 2 * pad);
    function base() {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = css("--line"); ctx.fillStyle = css("--text-3"); ctx.font = "13px sans-serif"; ctx.setLineDash([3, 4]);
      for (let v = 1; v <= 5; v++) { ctx.beginPath(); ctx.moveTo(pad, yOf(v)); ctx.lineTo(W - 10, yOf(v)); ctx.stroke(); ctx.fillText(v, 8, yOf(v) + 4); }
      ctx.setLineDash([]);
      const [, py] = sel.value.split("|"), segs = targetContour(py);
      const segW = (W - pad - 20) / segs.length;
      ctx.setLineDash([8, 6]); ctx.lineWidth = 3;
      segs.forEach((ch, i) => {
        const t = u.toneOf(py.split(" ")[i]); ctx.strokeStyle = css(`--t${t}`);
        ctx.beginPath();
        for (let k = 0; k <= 20; k++) {
          const p = k / 20; let v;
          if (ch.length === 3) v = p < 0.5 ? ch[0] + (ch[1] - ch[0]) * (p / 0.5) : ch[1] + (ch[2] - ch[1]) * ((p - 0.5) / 0.5);
          else v = ch[0] + (ch[1] - ch[0]) * p;
          const x = pad + 10 + i * segW + p * (segW - 20);
          k ? ctx.lineTo(x, yOf(v)) : ctx.moveTo(x, yOf(v));
        }
        ctx.stroke();
      });
      ctx.setLineDash([]);
    }
    function drawPitch(pts) {
      base();
      const voiced = pts.filter((p) => p.f);
      if (voiced.length < 3) return;
      const fs = voiced.map((p) => p.f).sort((a, b) => a - b), med = fs[Math.floor(fs.length / 2)];
      const t0 = voiced[0].t, t1 = voiced[voiced.length - 1].t || t0 + 1;
      ctx.strokeStyle = css("--text"); ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.beginPath();
      let started = false;
      for (const p of pts) {
        if (!p.f || p.t < t0 || p.t > t1) { started = false; continue; }   // putus saat jeda/tak bersuara
        const semis = 12 * Math.log2(p.f / med), v = u.clamp(3 + semis / 3, 0.6, 5.4);
        const x = pad + 10 + ((p.t - t0) / Math.max(1, t1 - t0)) * (W - pad - 40);
        started ? ctx.lineTo(x, yOf(v)) : ctx.moveTo(x, yOf(v)); started = true;
      }
      ctx.stroke();
    }
    sel.onchange = base; base();
    u.$("#scPlay", el).onclick = () => App.audio.speak(sel.value.split("|")[0], { rate: 0.7 });
    u.$("#scRec", el).onclick = async (e) => {
      const btn = e.currentTarget;
      if (!navigator.mediaDevices?.getUserMedia) return msg("Browser ini tidak mendukung akses mikrofon.");
      S.track("speaking");
      btn.classList.add("rec-on"); btn.disabled = true; msg("🎙️ Merekam… ucapkan sekarang!");
      try {
        const pts = await App.audio.recordPitch(2000, (p) => { if (p.length % 6 === 0) drawPitch(p); });
        drawPitch(pts);
        const voiced = pts.filter((p) => p.f).length;
        msg(voiced < 5 ? "Suara tidak terdeteksi — dekatkan mikrofon & ucapkan lebih keras." : "Bandingkan bentuk garis tebal (suaramu) dengan garis putus-putus (target). Ulangi sampai bentuknya mirip.");
        if (voiced >= 5) S.incFlag("scope");
      } catch (err) { msg("Tidak bisa mengakses mikrofon: " + err.message); }
      btn.classList.remove("rec-on"); btn.disabled = false;
    };
  }

  return { render };
})();
