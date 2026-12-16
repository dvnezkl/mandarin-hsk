/* =========================================================
   Halaman: Unit pelajaran — 6 tab skill
   Kosakata · Grammar · Membaca · Mendengar · Berbicara · Menulis
   ========================================================= */
App.views = App.views || {};
App.views.unit = (function () {
  const u = App.u, S = App.store;

  /* ---------- helper ---------- */
  function skillPassed(unitId, sk, score, pass) {
    const newly = S.recordSkill(unitId, sk, score, pass);
    if (newly) {
      S.incFlag("skillDone");
      const name = HSK.skills.find((s) => s.id === sk).name;
      u.toast(S.unitDone(unitId) ? "Unit selesai! Semua 6 skill lulus." : `${name} lulus!`);
    }
    App.refreshChrome();
  }
  function findExample(un, hz) {
    const mx = App.data.exampleFor(hz); if (mx) return mx;
    for (const g of un.grammar) for (const ex of g.examples) if (u.cleanZh(ex[0]).includes(hz)) return [u.cleanZh(ex[0]), ex[1], ex[2]];
    for (const l of un.dialogue.lines) if (l[1].includes(hz)) return [l[1], l[2], l[3]];
    return null;
  }
  function num2han(n) {
    const d = "零一二三四五六七八九";
    n = parseInt(n, 10); if (isNaN(n)) return "";
    if (n < 10) return d[n];
    if (n < 20) return "十" + (n % 10 ? d[n % 10] : "");
    if (n < 100) return d[Math.floor(n / 10)] + "十" + (n % 10 ? d[n % 10] : "");
    if (n < 1000) { const r = n % 100; return d[Math.floor(n / 100)] + "百" + (r ? (r < 10 ? "零" : "") + (r < 20 && r >= 10 ? "一" : "") + num2han(r) : ""); }
    if (n < 10000) { const r = n % 1000; return d[Math.floor(n / 1000)] + "千" + (r ? (r < 100 ? "零" : "") + num2han(r) : ""); }
    return String(n);
  }
  const normZh = (s) => u.onlyHan(s.replace(/\d+/g, (m) => num2han(m)));

  /* =================================================== */
  function render(el, params) {
    const un = App.data.unitById[params[0]];
    if (!un) { el.innerHTML = `<div class="card">Unit tidak ditemukan. <a href="#/kurikulum">Kembali</a></div>`; return; }
    let tab = params[1];
    if (!HSK.skills.some((s) => s.id === tab)) {
      const pr = S.unitProgress(un.id), k = pr.indexOf(false);
      tab = HSK.skills[k >= 0 ? k : 0].id;
      history.replaceState(null, "", `#/unit/${un.id}/${tab}`);
    }
    const idx = App.data.units.indexOf(un), prev = App.data.units[idx - 1], next = App.data.units[idx + 1];
    const pr = S.unitProgress(un.id);

    el.innerHTML = `
      <div class="crumb"><a href="#/kurikulum">Kurikulum</a> › HSK ${un.level} › Unit ${un.no}</div>
      <div class="page-head">
        <div><h1>Unit ${un.no}: ${u.esc(un.title)}</h1><p>${u.esc(un.goal)}</p></div>
        <div class="row">${prev ? `<a class="btn sm" href="#/unit/${prev.id}">‹ Unit ${prev.no}</a>` : ""}${next ? `<a class="btn sm" href="#/unit/${next.id}">Unit ${next.no} ›</a>` : ""}</div>
      </div>
      <div class="tabs">${HSK.skills.map((s, i) => `<button class="tab ${s.id === tab ? "active" : ""}" data-tab="${s.id}">${s.name} ${pr[i] ? '<span class="ok">✓</span>' : ""}</button>`).join("")}</div>
      <div id="tabBody"></div>`;
    u.$$(".tab", el).forEach((b) => b.onclick = () => App.go(`#/unit/${un.id}/${b.dataset.tab}`));
    S.track(tab);
    const body = u.$("#tabBody", el);
    ({ vocab, grammar, reading, listening, speaking, writing })[tab](body, un);
  }

  /* =================== KOSAKATA =================== */
  function vocab(body, un) {
    const inSRS = un.words.filter((w) => S.state.srs[w[0]]).length;
    body.innerHTML = `
      <div class="callout info" style="margin-bottom:14px">Klik kartu untuk mendengar, klik <b>${u.ic("pen")}</b> untuk melihat animasi urutan goresan. Warna = nada:
        <b class="t1">1 ˉ</b> · <b class="t2">2 ˊ</b> · <b class="t3">3 ˇ</b> · <b class="t4">4 ˋ</b> · <b class="t5">netral</b>.
        Alur: <b>Mode Belajar</b> (lihat semua kartu) → kata masuk SRS → <b>Uji Kosakata</b> (≥ 80%) untuk lulus.</div>
      <div class="row" style="margin-bottom:14px">
        <button class="btn primary" id="learnBtn">${u.ic("play")} Mode Belajar (${un.words.length} kartu)</button>
        <button class="btn" id="testBtn">Uji Kosakata</button>
        <button class="btn" id="playAll">${u.ic("sound")} Putar semua</button>
        <span class="spacer"></span><span class="pill ${inSRS === un.words.length ? "good" : ""}">${inSRS}/${un.words.length} di SRS</span>
      </div>
      <div id="vArea"><div class="word-grid">${un.words.map(([hz, py, mean, pos]) => `
        <div class="word" data-say="${u.esc(hz)}"><span class="tag-pos pos">${u.esc(pos)}</span>
          <button type="button" class="hz say-btn" data-say="${u.esc(hz)}" aria-label="Dengarkan ${u.esc(hz)}">${u.hzHTML(hz, py)}</button><div>${u.pyHTML(py)}</div><div class="mean">${u.esc(mean)}</div>
          ${S.state.srs[hz] ? `<span class="srs-mark" title="Ada di SRS"></span>` : ""}
          <button class="stroke-btn" data-stroke="${hz}" title="Lihat urutan goresan" aria-label="Urutan goresan ${hz}">${u.ic("pen")}</button></div>`).join("")}</div></div>`;

    u.$("#playAll", body).onclick = async (e) => {
      const btn = e.currentTarget; btn.disabled = true;
      for (const w of un.words) { if (!btn.isConnected) break; await App.audio.speak(w[0]); await new Promise((r) => setTimeout(r, 350)); }
      btn.disabled = false;
    };
    u.$("#learnBtn", body).onclick = () => learnMode(u.$("#vArea", body), un, () => vocab(body, un));
    u.$("#testBtn", body).onclick = () => vocabTest(u.$("#vArea", body), un);
  }

  function learnMode(area, un, done) {
    let i = 0;
    function show() {
      const [hz, py, mean, pos] = un.words[i];
      const ex = findExample(un, hz);
      area.innerHTML = `<div class="flash">
        <div class="quiz-top"><span class="small muted">${i + 1} / ${un.words.length}</span><div class="progress"><i style="width:${(i / un.words.length) * 100}%"></i></div></div>
        <div class="flash-card" data-say="${u.esc(hz)}">
          <button type="button" class="hz say-btn" data-say="${u.esc(hz)}" aria-label="Dengarkan ${u.esc(hz)}">${u.hzHTML(hz, py)}</button><div class="py">${u.pyHTML(py)}</div>
          <div class="mean">${u.esc(mean)} <span class="tag-pos">${pos}</span></div>
          <div id="lmStrokes" class="flash-strokes"></div>
          <div class="flash-bedah">${App.hanzi.breakdown(hz, { compact: true })}</div>
          ${ex ? `<div class="ex"><span class="zh">${u.esc(ex[0])}</span><br><span class="small">${u.esc(ex[1])}</span><br><span class="small faint">${u.esc(ex[2])}</span></div>` : ""}
          <div class="small faint" style="margin-top:6px">klik kartu untuk mendengar lagi · klik kotak goresan untuk mengulang animasi</div>
        </div>
        <div class="row" style="justify-content:center;margin-top:14px">
          <button class="btn" id="pv" ${i === 0 ? "disabled" : ""}>‹ Sebelumnya</button>
          ${ex ? `<button class="btn" data-say="${u.esc(ex[0])}">${u.ic("sound")} Contoh</button>` : ""}
          <button class="btn primary" id="nx">${i === un.words.length - 1 ? "Selesai ✓" : "Berikutnya ›"}</button></div>
        <p class="small faint" style="margin-top:10px">Tips: ucapkan keras-keras setiap kata 2× sebelum lanjut. <kbd>→</kbd> berikutnya</p></div>`;
      App.audio.speak(hz);
      App.strokes.mount(u.$("#lmStrokes", area), hz, py, { size: 92 });
      u.$("#pv", area).onclick = () => { i--; show(); };
      u.$("#nx", area).onclick = () => {
        if (i < un.words.length - 1) { i++; show(); return; }
        let added = 0; un.words.forEach((w) => { if (S.addToSRS(w[0])) added++; });
        u.toast(added ? `${added} kata baru masuk SRS. Sekarang uji dirimu!` : "Semua kata sudah di SRS.");
        App.refreshChrome();
        vocabTest(area, un);
      };
    }
    const keyH = (e) => { if (!area.isConnected) return document.removeEventListener("keydown", keyH); if (e.key === "ArrowRight") u.$("#nx", area)?.click(); if (e.key === "ArrowLeft") u.$("#pv", area)?.click(); };
    document.addEventListener("keydown", keyH, { signal: App.viewSignal });
    show();
  }

  function vocabTest(area, un) {
    const pool = App.data.words;
    const items = u.sample(un.words, Math.min(10, un.words.length)).map(([hz, py, mean], k) => {
      const others = u.sample(un.words.filter((w) => w[0] !== hz).length >= 2 ? un.words.filter((w) => w[0] !== hz) : pool, 2);
      if (k % 2 === 0) return App.quiz.mcq(`Apa arti kata ini?<span class="big">${u.hzHTML(hz, py)}</span>`, [mean, others[0][2], others[1][2]].map(u.esc), { say: hz, autoplay: false, explain: `${hz} ${u.joinPy(py)} = ${u.esc(mean)}`, reviewText: `${hz} = ${u.esc(mean)}` });
      return App.quiz.mcq(`Pilih hanzi untuk: <b>${u.esc(mean)}</b>`, [hz, others[0][0], others[1][0]].map((x) => `<span class="zh">${x}</span>`), { explain: `${hz} · ${u.joinPy(py)}`, reviewText: `${u.esc(mean)} = ${hz}` });
    });
    App.quiz.run(area, items, { passMark: 0.8, onFinish: (sc) => skillPassed(un.id, "vocab", sc, 0.8), onRetry: () => vocabTest(area, un) });
  }

  /* =================== GRAMMAR =================== */
  function formulaHTML(f) {
    const parts = f.split(/(\s+\+\s+|\s+\|\s+|\s+→\s+|\s+×\s+|\s+=\s+)/);
    return parts.map((p) => {
      const t = p.trim();
      if (!t) return "";
      if (/^[+|→×=]$/.test(t)) return `<span class="fx-op">${t === "|" ? "atau" : t}</span>`;
      let cls = "other";
      const han = /[㐀-鿿]/.test(t), lat = /[A-Za-z]/.test(t);
      if (han && !lat) cls = "key";
      else if (/^S\b/.test(t)) cls = "subj";
      else if (/^V\b|^V\//.test(t)) cls = "verb";
      else if (/^(O|N|N1|N2|Pemilik|Benda|Pron)\b/.test(t)) cls = "obj";
      else if (/^Adj\b/.test(t)) cls = "adj";
      else if (/^Waktu\b/.test(t)) cls = "time";
      else if (/^(Tempat|Orang|Kendaraan)\b/.test(t)) cls = "place";
      return `<span class="fx ${cls} ${han && lat ? "zh" : ""}">${u.esc(t)}</span>`;
    }).join("");
  }

  function grammar(body, un) {
    const st = S.skillState(un.id, "grammar");
    body.innerHTML = `
      <div class="callout info" style="margin-bottom:14px">Grammar Mandarin = <b>urutan kata</b>. Tidak ada konjugasi, tenses, atau bentuk jamak pada kata kerja.
        Baca setiap pola seperti rumus. Legenda: <span class="fx subj" style="padding:1px 6px">Subjek</span> <span class="fx verb" style="padding:1px 6px">Kata kerja</span> <span class="fx obj" style="padding:1px 6px">Objek/benda</span> <span class="fx adj" style="padding:1px 6px">Kata sifat</span> <span class="fx time" style="padding:1px 6px">Waktu</span> <span class="fx place" style="padding:1px 6px">Tempat/orang</span> <span class="fx key" style="padding:1px 6px">kata kunci</span></div>
      <div class="row" style="margin-bottom:14px"><button class="btn primary" id="gTest">Uji Grammar (${un.grammar.length * 3} soal)</button>
        ${st.attempts ? `<span class="pill ${st.done ? "good" : "warn"}">Skor terbaik ${Math.round(st.best * 100)}%</span>` : ""}</div>
      <div id="gArea" data-nw-mis="${(App.data.missionsOfUnit[un.id] || []).slice(-1)[0]?.id || ""}">${un.grammar.map((g, gi) => `
        <div class="card gp" data-nw-box>
          <div class="gp-head"><span class="pill accent">G${gi + 1}</span><h3>${u.esc(g.title)}</h3></div>
          <div class="formula">${formulaHTML(g.formula)}</div>
          ${App.syl.cite(g.id)}
          <p>${u.esc(g.explain)}</p>
          ${g.examples.map((ex) => `<div class="ex-line"><button class="icon-btn" data-say="${u.esc(u.cleanZh(ex[0]))}" aria-label="Dengarkan">${u.ic("sound")}</button>
            <div><div class="zh">${u.esc(u.cleanZh(ex[0]))}</div><div class="py">${u.esc(ex[1])}</div><div class="id">${u.esc(ex[2])}</div></div></div>`).join("")}
          ${(g.mistakes || []).map((m) => `<div class="mistake"><span class="x">✗</span><span class="zh">${u.esc(m[0])}</span><span class="v">✓</span><span class="zh">${u.esc(m[1])}</span><span class="why">${u.esc(m[2])}</span></div>`).join("")}
        </div>`).join("")}</div>`;
    u.$("#gTest", body).onclick = () => grammarTest(u.$("#gArea", body), un);
  }

  function grammarTest(area, un) {
    const items = [];
    for (const g of un.grammar) {
      for (const q of g.quiz) items.push(App.quiz.mcq(`<div class="small faint">${u.esc(g.title)}</div><span class="zh" style="font-size:1.3rem">${u.esc(q[0])}</span>`, q[1].map((o) => `<span class="zh">${u.esc(o)}</span>`), { explain: u.esc(q[2] || ""), reviewText: `${u.esc(q[0])} → ${u.esc(q[1][0])}` }));
      const ex = g.examples.find((e) => { const n = e[0].trim().split(/\s+/).length; return n >= 3 && n <= 9; });
      if (ex) {
        const toks = ex[0].trim().split(/\s+/).filter((t) => !/^[。？！，、]$/.test(t));
        items.push({ type: "order", prompt: `<div class="small faint">${u.esc(g.title)}</div>Susun kalimat: <b>${u.esc(ex[2])}</b>`, tokens: toks, explain0: u.esc(ex[1]), reviewText: `${u.esc(ex[2])} = ${u.cleanZh(ex[0])}` });
      }
    }
    App.quiz.run(area, u.shuffle(items), { passMark: 0.8, onFinish: (sc) => skillPassed(un.id, "grammar", sc, 0.8), onRetry: () => grammarTest(area, un) });
  }

  /* =================== MEMBACA =================== */
  function reading(body, un) {
    const D = un.dialogue, set = S.state.settings;
    body.innerHTML = `
      <div class="card">
        <div class="card-title"><h2>${u.esc(D.title)}</h2>
          <div class="row"><label class="small"><input type="checkbox" id="tPy" ${set.showPinyin ? "checked" : ""}> Pinyin</label>
          <label class="small"><input type="checkbox" id="tId"> Terjemahan</label>
          <button class="btn sm" id="playD">${u.ic("play")} Putar dialog</button></div></div>
        <p class="small muted">Strategi: (1) baca hanzi + pinyin, tebak artinya; (2) nyalakan terjemahan untuk cek; (3) putar audio dan ikuti dengan mata; (4) jawab kuis.</p>
        <div id="dLines">${D.lines.map((l, k) => `<div class="dialog-line" data-k="${k}"><div class="who">${u.esc(l[0])}</div>
          <div><div class="zh">${u.esc(l[1])}</div><div class="py">${u.esc(l[2])}</div><div class="id hidden">${u.esc(l[3])}</div></div>
          <button class="icon-btn" data-say="${u.esc(l[1])}" aria-label="Dengarkan">${u.ic("sound")}</button></div>`).join("")}</div>
      </div>
      <div class="card"><div class="card-title"><h2>Kuis pemahaman</h2></div><div id="rQuiz"><button class="btn primary" id="rStart">Mulai kuis (${D.questions.length} soal)</button></div></div>`;
    const lines = u.$("#dLines", body);
    const applyT = () => {
      u.$$(".py", lines).forEach((x) => x.classList.toggle("hidden", !u.$("#tPy", body).checked));
      u.$$(".id", lines).forEach((x) => x.classList.toggle("hidden", !u.$("#tId", body).checked));
    };
    u.$("#tPy", body).onchange = (e) => { set.showPinyin = e.target.checked; S.save(); applyT(); };
    u.$("#tId", body).onchange = applyT; applyT();
    u.$("#playD", body).onclick = async (e) => {
      const btn = e.currentTarget; btn.disabled = true;
      for (const [k, l] of D.lines.entries()) {
        if (!btn.isConnected) break;
        const row = u.$(`[data-k="${k}"]`, lines); row.classList.add("playing");
        await App.audio.speak(l[1]); row.classList.remove("playing");
        await new Promise((r) => setTimeout(r, 400));
      }
      btn.disabled = false;
    };
    const start = () => App.quiz.run(u.$("#rQuiz", body), D.questions.map((q) => App.quiz.mcq(u.esc(q[0]), q[1].map(u.esc), { reviewText: `${u.esc(q[0])} → ${u.esc(q[1][0])}` })),
      { passMark: 0.66, onFinish: (sc) => skillPassed(un.id, "reading", sc, 0.66), onRetry: start });
    u.$("#rStart", body).onclick = start;
  }

  /* =================== MENDENGAR =================== */
  function listening(body, un) {
    body.innerHTML = `<div class="callout info" style="margin-bottom:14px">Dengarkan, lalu pilih jawaban <b>tanpa melihat pinyin</b>. Tekan ${u.ic("slow")} untuk versi pelan. Lulus ≥ 80%.
      Gunakan headphone & coba tutup mata saat audio diputar.</div><div id="lArea"></div>`;
    const area = u.$("#lArea", body);
    const build = () => {
      const items = [];
      u.sample(un.words, 6).forEach(([hz, py, mean]) => {
        const others = u.sample(un.words.filter((w) => w[0] !== hz), 3);
        items.push(App.quiz.mcq("Kata apa yang kamu dengar?", [[hz, mean], ...others.map((o) => [o[0], o[2]])].map(([h, m]) => `<span class="zh">${h}</span> <span class="muted small">— ${u.esc(m)}</span>`),
          { say: hz, explain: `${hz} · ${u.joinPy(py)}`, reviewText: `${hz} (${u.joinPy(py)}) = ${u.esc(mean)}` }));
      });
      const sents = [...un.dialogue.lines.map((l) => [l[1], l[3]]), ...un.grammar.flatMap((g) => g.examples.map((e) => [u.cleanZh(e[0]), e[2]]))];
      u.sample(sents, 4).forEach(([zh, id]) => {
        const others = u.sample(sents.filter((s) => s[1] !== id), 2);
        items.push(App.quiz.mcq("Apa arti kalimat yang kamu dengar?", [id, others[0][1], others[1][1]].map(u.esc), { say: zh, explain: `<span class="zh">${u.esc(zh)}</span>`, reviewText: `${u.esc(zh)} = ${u.esc(id)}` }));
      });
      App.quiz.run(area, items, { passMark: 0.8, onFinish: (sc) => skillPassed(un.id, "listening", sc, 0.8), onRetry: build });
    };
    area.innerHTML = `<div style="text-align:center;padding:30px"><p>10 soal: 6 kata + 4 kalimat dari unit ini.</p><button class="btn primary lg" id="lStart">Mulai</button></div>`;
    u.$("#lStart", area).onclick = build;
  }

  /* =================== BERBICARA =================== */
  function speaking(body, un) {
    const target = 5;
    const items = [
      ...u.sample(un.words, 4).map((w) => ({ zh: w[0], py: u.joinPy(w[1]), id: w[2] })),
      ...un.dialogue.lines.map((l) => ({ zh: l[1], py: l[2], id: l[3] })),
      ...un.grammar.map((g) => g.examples[0]).map((e) => ({ zh: u.cleanZh(e[0]), py: e[1], id: e[2] }))
    ];
    const good = () => items.filter((it) => (S.state.speaking[it.zh] || 0) >= 70).length;
    const sr = App.audio.canRecognize;
    body.innerHTML = `
      <div class="callout info" style="margin-bottom:14px"><b>Shadowing</b>: dengarkan → tirukan persis (nada & ritme) → rekam.
        ${sr ? "Browser akan mengenali ucapanmu dan memberi skor kemiripan (≥ 70 = bagus)." : "Browser ini tidak mendukung pengenalan suara — gunakan Chrome/Edge, atau nilai dirimu sendiri dengan jujur."}
        Lulus: <b>${target} item</b> dengan skor ≥ 70. Untuk melatih nada secara visual, gunakan <a href="#/lab/scope">Tone Scope</a>.</div>
      <div class="row" style="margin-bottom:12px"><span class="pill" id="spCount"></span></div>
      <div id="spList">${items.map((it, k) => `<div class="speak-item" data-k="${k}">
        <div><div class="zh">${u.esc(it.zh)}</div><div class="small muted">${u.esc(it.py)}</div><div class="small faint">${u.esc(it.id)}</div></div>
        <div class="row" style="flex-wrap:nowrap"><button class="icon-btn" data-say="${u.esc(it.zh)}" title="Dengar" aria-label="Dengarkan">${u.ic("sound")}</button><button class="icon-btn" data-say="${u.esc(it.zh)}" data-rate="0.55" title="Pelan" aria-label="Putar pelan">${u.ic("slow")}</button>
          ${sr ? `<button class="icon-btn rec" title="Rekam" aria-label="Rekam suaramu">${u.ic("mic")}</button>` : `<button class="btn sm self" data-v="85">Mirip</button><button class="btn sm self" data-v="40">Belum</button>`}</div>
        <div class="res">${S.state.speaking[it.zh] != null ? `Skor terbaik: <span class="score" style="color:var(--${S.state.speaking[it.zh] >= 70 ? "good" : "warn"})">${S.state.speaking[it.zh]}</span>` : ""}</div></div>`).join("")}</div>`;
    const upd = () => { const g = good(); u.$("#spCount", body).textContent = `${g}/${target} item bagus`; u.$("#spCount", body).className = `pill ${g >= target ? "good" : ""}`; if (g >= target) skillPassed(un.id, "speaking", 1, 1); };
    const record = (it, row, score, heard) => {
      const prev = S.state.speaking[it.zh] || 0;
      S.state.speaking[it.zh] = Math.max(prev, score);
      if (score >= 70) S.incFlag("speak");
      S.save();
      u.$(".res", row).innerHTML = `${heard != null ? `Terdengar: <span class="zh">${u.esc(heard || "(tidak terdengar)")}</span> · ` : ""}Skor: <span class="score" style="color:var(--${score >= 70 ? "good" : "warn"})">${score}</span>${score >= 70 ? "" : " — dengarkan lagi & ulangi"}`;
      upd();
    };
    u.$$(".speak-item", body).forEach((row) => {
      const it = items[+row.dataset.k];
      const rec = u.$(".rec", row);
      if (rec) rec.onclick = async () => {
        rec.classList.add("rec-on");
        try {
          const alts = await App.audio.recognize();
          const tgt = normZh(it.zh);
          let best = 0, heard = alts[0] || "";
          for (const a of alts) { const s = u.similarity(tgt, normZh(a)); if (s > best) { best = s; heard = a; } }
          record(it, row, Math.round(best * 100), heard);
        } catch (e) {
          u.toast(e.message === "not-allowed" ? "Izin mikrofon ditolak. Izinkan di pengaturan browser." : `Pengenalan suara gagal (${e.message}). Coba lagi.`);
        }
        rec.classList.remove("rec-on");
      };
      u.$$(".self", row).forEach((b) => b.onclick = () => record(it, row, +b.dataset.v, null));
    });
    upd();
  }

  /* =================== MENULIS =================== */
  const loadHW = () => App.strokes.load();

  function writing(body, un) {
    const chars = App.data.unitChars[un.id];
    const need = Math.min(6, chars.length);
    const passedN = () => chars.filter((c) => S.state.writing[c]?.passed).length;
    let cur = chars.find((c) => !S.state.writing[c]?.passed) || chars[0];
    let writer = null;

    body.innerHTML = `
      <div class="callout info" style="margin-bottom:14px">${u.ic("pen")} Pilih karakter → tonton <b>animasi urutan goresan</b> → <b>Kuis menulis</b> (gambar dengan mouse/jari/stylus).
        Lulus per karakter jika kesalahan ≤ 3. Skill lulus setelah <b>${need}</b> karakter. Karakter baru di unit ini: ${chars.length}.</div>
      <div class="row" style="margin-bottom:12px"><span class="pill" id="wCount"></span></div>
      <div class="char-chips" id="chips" style="margin-bottom:16px"></div>
      <div class="write-wrap">
        <div><div class="hw-target" id="hw">
          <svg class="grid-bg" viewBox="0 0 280 280"><g stroke="var(--line)" stroke-dasharray="4 4"><line x1="0" y1="0" x2="280" y2="280"/><line x1="280" y1="0" x2="0" y2="280"/><line x1="140" y1="0" x2="140" y2="280"/><line x1="0" y1="140" x2="280" y2="140"/></g></svg>
          <div id="hwInner"></div></div>
          <div class="row" style="justify-content:center;margin-top:10px">
            <button class="btn sm" id="wAnim">${u.ic("play")} Animasi</button><button class="btn sm primary" id="wQuiz">${u.ic("pen")} Kuis menulis</button><button class="btn sm" id="wOut">Outline</button></div>
          <p class="small faint" id="wMsg" style="text-align:center;margin-top:8px"></p></div>
        <div id="wInfo"></div>
      </div>`;

    const chipsEl = u.$("#chips", body);
    const drawChips = () => {
      chipsEl.innerHTML = chars.map((c) => `<button class="chip ${c === cur ? "active" : ""} ${S.state.writing[c]?.passed ? "passed" : ""}" data-c="${c}">${c}</button>`).join("");
      u.$$(".chip", chipsEl).forEach((b) => b.onclick = () => { cur = b.dataset.c; drawChips(); load(); });
      const n = passedN(); u.$("#wCount", body).textContent = `${n}/${need} karakter lulus`;
      u.$("#wCount", body).className = `pill ${n >= need ? "good" : ""}`;
    };
    const info = () => {
      const ws = App.data.wordsWithChar(cur).slice(0, 6);
      u.$("#wInfo", body).innerHTML = `<div class="card"><div class="row"><button class="icon-btn" style="width:76px;height:76px;font:500 2.6rem var(--font-kai)" data-say="${cur}">${cur}</button>
        <div><div class="small faint">Muncul dalam kata:</div>${ws.map((w) => `<div><span class="zh" style="font-size:1.1rem">${w.hz}</span> ${u.pyHTML(w.py)} <span class="muted small">— ${u.esc(w.mean)}</span></div>`).join("")}</div></div>
        <p class="small muted" style="margin-top:10px">Ingat aturan goresan: atas→bawah, kiri→kanan, horizontal sebelum vertikal, luar→dalam, tutup terakhir. Lihat <a href="#/lab/hanzi">Dasar Hanzi</a>.</p>
        ${S.state.writing[cur] ? `<p class="small">Hasil terakhir: ${S.state.writing[cur].passed ? "lulus" : "belum"} · ${S.state.writing[cur].mistakes} kesalahan</p>` : ""}</div>`;
    };
    const msg = (t) => { u.$("#wMsg", body).textContent = t; };

    function load() {
      info();
      const inner = u.$("#hwInner", body); inner.innerHTML = "";
      if (!window.HanziWriter) return;
      writer = HanziWriter.create(inner, cur, { width: 280, height: 280, padding: 18, showOutline: true, strokeColor: getComputedStyle(document.documentElement).getPropertyValue("--text").trim() || "#222",
        radicalColor: "#c92a2a", outlineColor: getComputedStyle(document.documentElement).getPropertyValue("--line").trim() || "#ddd", drawingWidth: 22, strokeAnimationSpeed: 1, delayBetweenStrokes: 250,
        onLoadCharDataError: () => msg("Data goresan karakter ini tidak tersedia.") });
      msg("");
    }
    u.$("#wAnim", body).onclick = () => writer && writer.animateCharacter();
    let outline = true;
    u.$("#wOut", body).onclick = () => { if (!writer) return; outline = !outline; outline ? writer.showOutline() : writer.hideOutline(); };
    u.$("#wQuiz", body).onclick = () => {
      if (!writer) return;
      msg("Gambar goresan satu per satu…");
      writer.quiz({
        showHintAfterMisses: 2,
        onMistake: (s) => msg(`Goresan ${s.strokeNum + 1}: belum tepat (${s.totalMistakes} kesalahan)`),
        onCorrectStroke: (s) => msg(`Goresan ${s.strokeNum + 1} ✓ — sisa ${s.strokesRemaining}`),
        onComplete: (s) => {
          const passed = s.totalMistakes <= 3;
          const prev = S.state.writing[cur];
          S.state.writing[cur] = { passed: passed || !!prev?.passed, mistakes: s.totalMistakes, at: u.dayKey() };
          S.save();
          msg(passed ? `Selesai dengan ${s.totalMistakes} kesalahan — lulus!` : `Selesai dengan ${s.totalMistakes} kesalahan. Coba lagi (maks 3).`);
          drawChips(); info();
          if (passedN() >= need) skillPassed(un.id, "writing", 1, 1);
        }
      });
    };
    drawChips();
    info();
    msg("Memuat modul penulisan…");
    loadHW().then(load).catch(() => msg("Modul penulisan butuh koneksi internet (Hanzi Writer dari CDN). Sambungkan internet lalu buka tab ini lagi."));
  }

  return { render, formulaHTML };
})();
