/* =========================================================
   Halaman: Misi harian (belajar berbasis masalah)
   #/misi            → peta misi (41 misi, urut unit HSK 1)
   #/misi/:id/:step  → 1 Masalah · 2 Kosakata · 3 Pola · 4 Tantangan · 5 Ucapkan
   Isi = kata & grammar HSK 1 yang sama; hanya penyajiannya berupa misi.
   ========================================================= */
App.views = App.views || {};
App.views.misi = (function () {
  const u = App.u, S = App.store, D = () => App.data;
  const STEPS = [["masalah", "", "Masalah"], ["kosakata", "", "Kosakata"], ["pola", "", "Pola"], ["tantangan", "", "Tantangan"], ["ucapkan", "", "Ucapkan"]];
  const PUNCT = /^[，。！？、；：,.!?]+$/;
  const short = (m) => String(m).split(/[;(]/)[0].trim();
  /* cari versi berspasi (per kata) dari sebuah kalimat di data misi/unit */
  let spacedIdx = null;
  function spaced(zh) {
    if (!spacedIdx) {
      spacedIdx = {};
      for (const m of D().missions) for (const t of m.tasks) if (t[0] === "build") spacedIdx[t[2].replace(/\s+/g, "")] = t[2];
      for (const un of D().units) for (const g of un.grammar) for (const e of g.examples) spacedIdx[e[0].replace(/\s+/g, "")] = e[0];
    }
    return spacedIdx[zh.replace(/\s+/g, "")] || [...zh].join(" ");
  }

  /* pinyin + arti singkat untuk sebuah token (bantuan di kuis susun kalimat) */
  function gloss(t) {
    const W = D().wordMap;
    if (W[t]) return `${u.esc(W[t].py)}<br>${u.esc(short(W[t].mean))}`;
    if (HSK.names && HSK.names[t]) return `${u.esc(HSK.namePy?.[t] || "")}<br>${u.esc(HSK.names[t])}`;
    if (/^[零一二三四五六七八九十百千两]+$/.test(t)) return [...t].map((c) => W[c] ? W[c].py : c).join(" ");
    return "";
  }
  const sentenceHTML = (zh, py, id) => `<div class="mis-sent"><button class="icon-btn" data-say="${u.esc(zh)}" title="Dengar" aria-label="Dengarkan">${u.ic("sound")}</button>
    <div><div class="zh">${u.esc(zh)}</div><div class="py">${u.esc(py)}</div><div class="id"><span class="idb">ID</span> ${u.esc(id)}</div></div></div>`;

  /* =================== PETA MISI =================== */
  function map(el) {
    const ms = D().missions, done = ms.filter((m) => S.missionDone(m.id)).length;
    const next = ms.find((m) => !S.missionDone(m.id));
    el.innerHTML = `
      <div class="page-head"><div><h1>Misi Harian</h1>
        <p>1 hari = 1 misi. Setiap misi adalah <b>masalah nyata</b> yang harus kamu selesaikan dengan kosakata & grammar HSK 1. Isinya tetap 300 kata & ${D().grammarCount} poin grammar HSK 1, dibagi per unit.</p></div>
        <div class="pill ${done === ms.length ? "good" : "accent"}" style="font-size:.9rem;padding:6px 12px">${u.ic("check")} ${done} / ${ms.length} misi</div></div>
      <div class="callout info" style="margin-bottom:14px">Ceritanya: kamu, <b>Devin</b>, dengan nama Mandarin <b>戴文 Dài Wén</b>, insinyur Indonesia yang mulai bekerja dengan tim dari Tiongkok. Rekanmu <b>王小月 (Wang Xiaoyue)</b>.
        Alur tiap misi: <b>Masalah → Kosakata → Pola → Tantangan → Ucapkan</b>. Lupa nada/pinyin? Buka <a href="#/lab">Acuan</a>.</div>
      ${D().units.map((un) => {
        const list = D().missionsOfUnit[un.id] || [];
        return `<div class="card"><div class="card-title"><h2>Unit ${un.no} · ${u.esc(un.title)}</h2>
          <a class="small muted" href="#/unit/${un.id}">latihan skill unit ›</a></div>
          <div class="mis-grid">${list.map((m) => missionCard(m, next && next.id === m.id)).join("")}</div></div>`;
      }).join("")}`;
  }
  function missionCard(m, isNext) {
    const st = S.missionState(m.id), done = st && st.done;
    return `<a class="mis-card ${done ? "done" : ""} ${isNext ? "next" : ""}" href="#/misi/${m.id}">
      <div class="mis-top"><span class="mis-ic">${m.icon}</span><div><div class="u-no">Misi ${m.no} ${done ? "· <span style='color:var(--good)'>✓ selesai</span>" : isNext ? "· <span style='color:var(--accent)'>hari ini</span>" : ""}</div>
      <div class="u-title">${u.esc(m.title)}</div></div></div>
      <p class="small muted" style="margin:8px 0 6px">${u.esc(m.can)}</p>
      <div class="small faint">${m.words.length} kata · ${m.grammar.length} pola${st ? ` · skor terbaik ${Math.round(st.best * 100)}%` : ""}</div></a>`;
  }

  /* =================== HALAMAN MISI =================== */
  function render(el, params) {
    if (!params[0]) { S.track("grammar"); return map(el); }
    const m = D().missionById[params[0]];
    if (!m) { el.innerHTML = `<div class="card">Misi tidak ditemukan. <a href="#/misi">Kembali</a></div>`; return; }
    let step = STEPS.findIndex((s) => s[0] === params[1]);
    if (step < 0) step = 0;
    const un = D().unitById[m.unit], ms = D().missions, idx = ms.indexOf(m);
    const prev = ms[idx - 1], next = ms[idx + 1], st = S.missionState(m.id);
    const unitMs = D().missionsOfUnit[m.unit];

    el.innerHTML = `<div data-nw-mis="${m.id}">
      <div class="crumb"><a href="#/misi">Misi</a> › HSK 1 · <a href="#/unit/${un.id}">Unit ${un.no}: ${u.esc(un.title)}</a> › bagian ${unitMs.indexOf(m) + 1}/${unitMs.length}</div>
      <div class="page-head">
        <div><h1>Misi ${m.no}: ${u.esc(m.title)} ${st && st.done ? '<span class="pill good">✓ selesai</span>' : ""}</h1><p>${u.esc(m.can)}</p></div>
        <div class="row">${prev ? `<a class="btn sm" href="#/misi/${prev.id}">‹ Misi ${prev.no}</a>` : ""}${next ? `<a class="btn sm" href="#/misi/${next.id}">Misi ${next.no} ›</a>` : ""}</div>
      </div>
      <div class="stepper">${STEPS.map((s, i) => `<button class="st-step ${i === step ? "active" : ""} ${i < step || (st && st.done && i <= 3) ? "past" : ""}" data-s="${s[0]}">
        <span class="st-dot">${i + 1}</span><span>${s[1]} ${s[2]}</span></button>`).join("")}</div>
      <div id="misBody" data-nw-box></div></div>`;
    u.$$(".st-step", el).forEach((b) => b.onclick = () => App.go(`#/misi/${m.id}/${b.dataset.s}`));
    const body = u.$("#misBody", el);
    const go = (i) => App.go(`#/misi/${m.id}/${STEPS[i][0]}`);
    S.track(["grammar", "vocab", "grammar", "grammar", "speaking"][step]);
    [problem, tools, patterns, challenge, speak][step](body, m, go, un);
  }

  /* ---------- 1 · Masalah ---------- */
  function problem(body, m, go, un) {
    const builds = m.tasks.filter((t) => t[0] === "build"), replies = m.tasks.filter((t) => t[0] === "reply");
    body.innerHTML = `
      <div class="card mis-problem">
        <div class="mis-label">Masalah hari ini</div>
        <p class="mis-story">${u.esc(m.problem)}</p>
        <div class="mis-goal"><b>Target:</b> ${u.esc(m.can)}</div>
      </div>
      <div class="grid g2">
        <div class="card"><h3>Misi selesai bila kamu bisa…</h3>
          <ol class="mis-checklist">${builds.map((t) => `<li>${u.esc(t[1])}</li>`).join("")}
            ${replies.map((t) => `<li>Menanggapi ucapan: <span class="zh">${u.esc(t[2])}</span> <span class="small muted">(${u.esc(t[4])})</span></li>`).join("")}</ol>
          <p class="small faint">Lulus tantangan ≥ 80% → misi selesai, kata masuk SRS untuk diulang di hari-hari berikutnya.</p></div>
        <div class="card"><h3>Alat yang akan kamu pakai</h3>
          <p class="small muted" style="margin-top:0">${m.words.length} kata baru (HSK 1 · Unit ${un.no}):</p>
          <div class="tool-chips">${m.words.map((hz) => { const w = D().wordMap[hz]; return `<button class="tool-chip" data-say="${hz}"><span class="zh">${hz}</span><small>${u.esc(short(w.mean))}</small></button>`; }).join("")}</div>
          <p class="small muted" style="margin:12px 0 6px">${m.grammar.length} pola grammar:</p>
          ${m.grammar.map((gid) => { const g = D().grammarById[gid]; return `<div class="formula sm">${App.views.unit.formulaHTML(g.formula)}</div><div class="small" style="margin:2px 0 8px">${u.esc(g.title)}</div>`; }).join("")}
        </div>
      </div>
      <div class="row" style="justify-content:flex-end"><button class="btn" id="skip">Langsung ke tantangan</button><button class="btn primary" id="go">Siapkan alat: kosakata ›</button></div>`;
    u.$("#go", body).onclick = () => go(1);
    u.$("#skip", body).onclick = () => go(3);
  }

  /* ---------- 2 · Kosakata ---------- */
  function tools(body, m, go) {
    const words = m.words.map((hz) => D().wordMap[hz]);
    body.innerHTML = `
      <div class="callout info" style="margin-bottom:14px">Jangan hafal mentah: lihat <b>rumus kata</b> (makna tiap karakter) dan <b>dipakai di kalimat apa</b>. Klik kartu untuk mendengar, <b>${u.ic("pen")} /</b> untuk urutan goresan & bedah hanzi lengkap.
        Setelah semua kartu dilihat, kata masuk SRS.</div>
      <div class="row" style="margin-bottom:14px"><button class="btn primary" id="learn">${u.ic("play")} Kartu satu per satu (${words.length})</button><button class="btn" id="check">Cek cepat arti</button>
        <span class="spacer"></span><span class="pill">${words.filter((w) => S.state.srs[w.hz]).length}/${words.length} di SRS</span></div>
      <div id="tArea"><div class="tool-list">${words.map((w) => {
        const ex = D().exampleFor(w.hz);
        return `<div class="tool-word">
          <div class="word" data-say="${u.esc(w.hz)}"><span class="tag-pos pos">${u.esc(w.pos)}</span><button type="button" class="hz say-btn" data-say="${u.esc(w.hz)}" aria-label="Dengarkan ${u.esc(w.hz)}">${u.hzHTML(w.hz, w.py)}</button><div>${u.pyHTML(w.py)}</div><div class="mean">${u.esc(w.mean)}</div>
            <button class="stroke-btn" data-stroke="${w.hz}" title="Urutan goresan" aria-label="Urutan goresan">${u.ic("pen")}</button></div>
          <div class="tool-ex"><button class="tool-f" data-stroke="${w.hz}" title="Buka bedah hanzi">${App.hanzi.formula(w.hz)} <span class="small faint">· detail ›</span></button>
            ${ex ? `<div class="small faint" style="margin-top:6px">Dipakai di kalimat:</div>${App.hanzi.structure(spaced(ex[0]), { py: ex[1], id: ex[2] })}` : `<div class="small faint">Kata ini dipakai sebagai alat bantu di misi ini.</div>`}</div></div>`;
      }).join("")}</div>
      <div class="row" style="justify-content:space-between;margin-top:14px"><button class="btn" id="back">‹ Masalah</button><button class="btn primary" id="go">Lanjut: pola grammar ›</button></div></div>`;
    u.$("#go", body).onclick = () => { addWords(m); go(2); };
    u.$("#back", body).onclick = () => go(0);
    u.$("#learn", body).onclick = () => flash(u.$("#tArea", body), m, words, () => go(2));
    u.$("#check", body).onclick = () => quickCheck(u.$("#tArea", body), m, words, () => go(2));
  }
  function addWords(m) {
    let n = 0; m.words.forEach((hz) => { if (S.addToSRS(hz)) n++; });
    if (n) { u.toast(`${n} kata masuk SRS — akan muncul di Review.`); App.refreshChrome(); }
  }
  function flash(area, m, words, done) {
    let i = 0;
    const show = () => {
      const w = words[i], ex = D().exampleFor(w.hz);
      area.innerHTML = `<div class="flash">
        <div class="quiz-top"><span class="small muted">${i + 1} / ${words.length}</span><div class="progress"><i style="width:${(i / words.length) * 100}%"></i></div></div>
        <div class="flash-card" data-say="${u.esc(w.hz)}"><button type="button" class="hz say-btn" data-say="${u.esc(w.hz)}" aria-label="Dengarkan ${u.esc(w.hz)}">${u.hzHTML(w.hz, w.py)}</button><div class="py">${u.pyHTML(w.py)}</div>
          <div class="mean"><span class="idb">ID</span> ${u.esc(w.mean)} <span class="tag-pos">${w.pos}</span></div><div id="fStrokes" class="flash-strokes"></div>
          <div class="flash-bedah">${App.hanzi.breakdown(w.hz, { compact: true })}</div>
          ${ex ? `<div class="ex"><span class="zh">${u.esc(ex[0])}</span><br><span class="small">${u.esc(ex[1])}</span><br><span class="small faint">${u.esc(ex[2])}</span></div>` : ""}</div>
        <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="pv" ${i ? "" : "disabled"}>‹ Sebelumnya</button>
          ${ex ? `<button class="btn" data-say="${u.esc(ex[0])}">${u.ic("sound")} Kalimat</button>` : ""}<button class="btn primary" id="nx">${i === words.length - 1 ? "Selesai ✓" : "Berikutnya ›"}</button></div></div>`;
      App.audio.speak(w.hz);
      App.strokes.mount(u.$("#fStrokes", area), w.hz, w.py, { size: 92 });
      u.$("#pv", area).onclick = () => { i--; show(); };
      u.$("#nx", area).onclick = () => { if (i < words.length - 1) { i++; show(); } else { addWords(m); quickCheck(area, m, words, done); } };
    };
    show();
  }
  function quickCheck(area, m, words, done) {
    const pool = D().words;
    const items = u.shuffle(words).map((w, k) => {
      const others = u.sample(pool.filter((x) => x.hz !== w.hz && x.mean !== w.mean), 2);
      return k % 2 === 0
        ? App.quiz.mcq(`Apa arti kata ini?<span class="big">${u.hzHTML(w.hz, w.py)}</span>`, [w.mean, others[0].mean, others[1].mean].map(u.esc), { say: w.hz, autoplay: false, explain: `${w.hz} ${u.joinPy(w.py)} = ${u.esc(w.mean)}`, reviewText: `${w.hz} = ${u.esc(w.mean)}` })
        : App.quiz.mcq(`Pilih hanzi untuk: <b>${u.esc(w.mean)}</b>`, [w.hz, others[0].hz, others[1].hz].map((x) => `<span class="zh">${x}</span>`), { explain: `${w.hz} · ${u.joinPy(w.py)}`, reviewText: `${u.esc(w.mean)} = ${w.hz}` });
    });
    App.quiz.run(area, items, { passMark: 0.8, passText: "Kosakata siap dipakai. Lanjut ke pola grammar!",
      onFinish: (sc, pass) => { addWords(m); if (pass) setTimeout(() => { const r = u.$(".quiz-end .row", area); if (r) r.insertAdjacentHTML("beforeend", `<button class="btn primary" id="toPola">Lanjut: pola ›</button>`); const b = u.$("#toPola", area); if (b) b.onclick = done; }, 0); },
      onRetry: () => quickCheck(area, m, words, done) });
  }

  /* ---------- 3 · Pola grammar ---------- */
  /* kalimat contoh dari data unit sudah dipisah per kata; kalimat misi juga */
  function legendHTML() {
    const L = [["subj", "kata ganti / nama"], ["obj", "kata benda"], ["time", "waktu"], ["verb", "kata kerja"], ["adj", "kata sifat"], ["place", "keterangan"], ["key", "kata tanya"], ["num", "angka / satuan"], ["part", "partikel"]];
    return `<div class="st-legend">${L.map(([c, n]) => `<span class="st-tok mini c-${c}"><span class="st-lbl">${n}</span></span>`).join("")}</div>`;
  }
  function grammarCard(g, gi, m) {
    const H = App.hanzi, qa = HSK.grammarQA && HSK.grammarQA[g.id];
    const exZh = g.examples.map((e) => e[0]);
    const qaZh = qa ? qa.pairs.flatMap((p) => [p[0], p[3]]) : [];
    const words = H.wordsIn([...exZh, ...qaZh]);
    const apps = m ? m.tasks.filter((t) => t[0] === "build" && H.applies(g.id, t[2])) : [];
    return `<div class="card gp" data-nw-box>
      <div class="gp-head"><span class="pill accent">Pola ${gi + 1}</span><h3>${u.esc(g.title)}</h3><span class="spacer"></span>${statusPill(S.grammarStatus(g.id))}</div>
      <div class="formula">${App.views.unit.formulaHTML(g.formula)}</div>
      ${App.syl.cite(g.id)}
      <p>${u.esc(g.explain)}</p>
      ${qa ? `<div class="qa-box">
        <div class="qa-cols">
          <div class="qa-col q"><div class="qa-h">Cara bertanya</div><div class="formula sm">${App.views.unit.formulaHTML(qa.ask)}</div></div>
          <div class="qa-arrow">→</div>
          <div class="qa-col a"><div class="qa-h">${u.ic("check")} Cara menjawab</div><div class="qa-ans">${u.esc(qa.answer)}</div></div>
        </div>
        <div class="small" style="margin:6px 0 4px">${u.esc(qa.rule)}</div>
        ${qa.pairs.map((p) => `<div class="qa-pair"><div class="qa-tag q">Tanya</div>${H.structure(p[0], { py: p[1], id: p[2] })}<div class="qa-tag a">Jawab</div>${H.structure(p[3], { py: p[4], id: p[5] })}</div>`).join("")}
      </div>` : ""}
      <h4 class="gp-sub">Struktur contoh kalimat</h4>
      ${g.examples.map((ex) => H.structure(ex[0], { py: ex[1], id: ex[2] })).join("")}
      ${words.length ? `<h4 class="gp-sub">Kata yang dipakai pola ini</h4><div class="tool-chips">${words.map((w) => `<button class="tool-chip ${m && m.words.includes(w.hz) ? "hl" : ""}" data-say="${w.hz}" title="${u.esc(w.py)}"><span class="zh">${w.hz}</span><small>${u.esc(short(w.mean))}</small></button>`).join("")}</div>
        ${m ? `<div class="small faint" style="margin-top:4px">Bertanda warna = kata baru di misi ini.</div>` : ""}` : ""}
      ${apps.length ? `<h4 class="gp-sub">Pola ini kamu terapkan di tantangan misi ini</h4>${apps.map((t) => `<div class="small muted" style="margin-top:6px">${u.esc(t[1])}</div>${H.structure(t[2], { py: t[3], id: t[4] })}`).join("")}` : ""}
      ${(g.mistakes || []).length ? `<h4 class="gp-sub">Kesalahan umum</h4>` : ""}
      ${(g.mistakes || []).map((x) => `<div class="mistake"><span class="x">✗</span><span><span class="zh">${u.esc(x[0])}</span><small class="mk-py">${u.esc(H.pinyinOf(x[0]))}</small></span><span class="v">✓</span><span><span class="zh">${u.esc(x[1])}</span><small class="mk-py">${u.esc(H.pinyinOf(x[1]))}</small> <button class="icon-btn sm" data-say="${u.esc(x[1])}" title="Dengar" aria-label="Dengarkan">${u.ic("sound")}</button></span><span class="why">${u.esc(x[2])}</span></div>`).join("")}
    </div>`;
  }
  function patterns(body, m, go) {
    const gs = m.grammar.map((id) => D().grammarById[id]);
    body.innerHTML = `
      <div class="callout info" style="margin-bottom:14px">Grammar Mandarin = <b>urutan kata</b>, seperti rumus. Untuk setiap pola kamu lihat: <b>cara bertanya → cara menjawab</b>, <b>struktur kalimat</b> (warna = jenis kata), <b>kata yang dipakai</b>, dan <b>di mana pola ini kamu terapkan</b> di tantangan hari ini.
        ${legendHTML()}</div>
      <div id="pArea">${gs.map((g, gi) => grammarCard(g, gi, m)).join("")}
      <div class="row" style="justify-content:space-between"><button class="btn" id="back">‹ Kosakata</button>
        <span class="row"><button class="btn" id="try">Coba pola (${gs.reduce((s, g) => s + g.quiz.length, 0)} soal)</button><button class="btn primary" id="go">Hadapi tantangan ›</button></span></div></div>`;
    u.$("#go", body).onclick = () => go(3);
    u.$("#back", body).onclick = () => go(1);
    u.$("#try", body).onclick = () => {
      const items = gs.flatMap((g) => g.quiz.map((q) => App.quiz.mcq(`<div class="small faint">${u.esc(g.title)}</div><span class="zh" style="font-size:1.3rem">${u.esc(q[0])}</span>`, q[1].map((o) => `<span class="zh">${u.esc(o)}</span>`), { explain: u.esc(q[2] || ""), reviewText: `${u.esc(q[0])} → ${u.esc(q[1][0])}` })));
      const area = u.$("#pArea", body);
      App.quiz.run(area, u.shuffle(items), { passMark: 0.8, passText: "Polanya sudah dipahami. Saatnya tantangan!", onFinish: (sc, pass) => {
        setTimeout(() => { const r = u.$(".quiz-end .row", area); if (r) { r.insertAdjacentHTML("beforeend", `<button class="btn primary" id="toT">Hadapi tantangan ›</button>`); u.$("#toT", area).onclick = () => go(3); } }, 0);
      } });
    };
  }
  const statusPill = (s) => s === "done" ? `<span class="pill good">✓ dikuasai</span>` : s === "partial" ? `<span class="pill warn">◐ sedang dilatih</span>` : `<span class="pill">○ belum</span>`;

  /* ---------- 4 · Tantangan ---------- */
  function challenge(body, m, go, un) {
    const hints = S.state.settings.missionHints !== false;
    body.innerHTML = `
      <div class="card mis-problem slim"><div class="mis-label">Masalah</div><p class="mis-story" style="margin:0">${u.esc(m.problem)}</p></div>
      <div class="row" style="margin-bottom:10px"><label class="small"><input type="checkbox" id="hint" ${hints ? "checked" : ""}> Tampilkan bantuan pinyin & arti di kepingan kata</label>
        <span class="spacer"></span><span class="small muted">Lulus ≥ 80%</span></div>
      <div id="cArea" class="card"></div>`;
    u.$("#hint", body).onchange = (e) => { S.state.settings.missionHints = e.target.checked; S.save(); challenge(body, m, go, un); };
    const items = m.tasks.map((t) => toItem(t, hints));
    const area = u.$("#cArea", body);
    App.quiz.run(area, items, { passMark: 0.8, passText: "Masalah terpecahkan! Misi selesai.",
      onFinish: (score, pass) => {
        const newly = S.recordMission(m.id, score, 0.8);
        if (pass) {
          addWords(m);
          if (newly) {
            S.incFlag("skillDone"); S.incFlag("missionDone");
            const all = D().missionsOfUnit[m.unit].every((x) => S.missionDone(x.id));
            if (all) { S.recordSkill(un.id, "vocab", 1, 0.8); S.recordSkill(un.id, "grammar", 1, 0.8); }
            u.toast(all ? `Semua misi Unit ${un.no} selesai! Kosakata & Grammar unit ditandai lulus.` : "Misi selesai!");
          }
          App.refreshChrome();
          setTimeout(() => { const r = u.$(".quiz-end .row", area); if (r) { r.insertAdjacentHTML("beforeend", `<button class="btn primary" id="toS">Ucapkan kalimatnya ›</button>`); u.$("#toS", area).onclick = () => go(4); } }, 0);
        }
      },
      onRetry: () => challenge(body, m, go, un) });
  }
  function toItem(t, hints) {
    if (t[0] === "build") {
      const [, sit, zh, py, id] = t;
      const all = zh.split(" "), toks = all.filter((x) => !PUNCT.test(x)), full = all.join("");
      return { type: "order", prompt: `<div class="mis-sit">${u.esc(sit)}</div><div class="small muted" style="margin-top:6px">Susun kepingan kata menjadi kalimat Mandarin:</div>`,
        tokens: toks, answerText: full, gloss: hints ? gloss : null,
        explain0: `<div style="margin-top:6px">${App.hanzi.structure(zh, { py, id })}</div>`,
        reviewText: `${u.esc(sit)} → <span class="zh">${u.esc(full)}</span> (${u.esc(id)})` };
    }
    const [, sit, say, py, id, opts, why] = t;
    const zhOpts = /[㐀-鿿]/.test(opts[0][0]);
    const optHTML = (o) => zhOpts ? `<span class="zh">${u.esc(o[0])}</span>` : u.esc(o[0]);
    const list = opts.map((o, k) => `<div class="small">${k === 0 ? "✓" : "✗"} ${zhOpts ? `<span class="zh">${u.esc(o[0])}</span>` : u.esc(o[0])}${o[1] ? ` — ${u.esc(o[1])}` : ""}</div>`).join("");
    return App.quiz.mcq(`<div class="mis-sit">${u.esc(sit)}</div>
      <div class="speech"><span class="zh">${u.esc(say)}</span><div class="small muted">${u.esc(py)}${zhOpts ? ` · <span class="idb">ID</span> ${u.esc(id)}` : ""}</div></div>
      <div class="small muted">${zhOpts ? "Apa jawabanmu yang tepat?" : "Apa maksudnya?"}</div>`,
      opts.map(optHTML), { say, explain: `${u.esc(why)}<div style="margin-top:6px">${zhOpts ? "" : `<span class="idb">ID</span> ${u.esc(id)}<br>`}${list}</div>`, reviewText: `${u.esc(sit)} <span class="zh">${u.esc(say)}</span> → ${optHTML(opts[0])}` });
  }

  /* ---------- 5 · Ucapkan ---------- */
  function speak(body, m, go) {
    const sents = m.sentences, sr = App.audio.canRecognize, st = S.missionState(m.id);
    const next = D().missions.find((x) => !S.missionDone(x.id));
    body.innerHTML = `
      ${st && st.done ? `<div class="callout good" style="margin-bottom:14px"><b>Misi selesai!</b> Sekarang kamu bisa: ${u.esc(m.can)}</div>` : `<div class="callout warn" style="margin-bottom:14px">Misi belum selesai — kerjakan <a href="#/misi/${m.id}/tantangan">Tantangan</a> dulu. Kamu tetap boleh latihan ucapan di sini.</div>`}
      <div class="callout info" style="margin-bottom:14px"><b>Shadowing</b>: dengarkan → tirukan persis (nada & ritme) → rekam. ${sr ? "Skor ≥ 70 = bagus." : "Browser ini tidak bisa mengenali suara; nilai dirimu sendiri dengan jujur."}
        Ini kalimat-kalimat yang baru saja kamu susun untuk memecahkan masalah.</div>
      <div id="spList">${sents.map((s, k) => `<div class="speak-item" data-k="${k}">
        <div><div class="zh">${u.esc(s.zh)}</div><div class="small muted">${u.esc(s.py)}</div><div class="small faint"><span class="idb">ID</span> ${u.esc(s.id)}</div></div>
        <div class="row" style="flex-wrap:nowrap"><button class="icon-btn" data-say="${u.esc(s.zh)}" title="Dengar" aria-label="Dengarkan">${u.ic("sound")}</button><button class="icon-btn" data-say="${u.esc(s.zh)}" data-rate="0.55" title="Pelan" aria-label="Putar pelan">${u.ic("slow")}</button>
          ${sr ? `<button class="icon-btn rec" title="Rekam" aria-label="Rekam suaramu">${u.ic("mic")}</button>` : `<button class="btn sm self" data-v="85">Mirip</button><button class="btn sm self" data-v="40">Belum</button>`}</div>
        <div class="res">${S.state.speaking[s.zh] != null ? `Skor terbaik: <span class="score">${S.state.speaking[s.zh]}</span>` : ""}</div></div>`).join("")}</div>
      <div class="row" style="justify-content:space-between;margin-top:14px"><a class="btn" href="#/misi">Peta misi</a>
        <span class="row"><a class="btn" href="#/unit/${m.unit}/reading">Latihan membaca Unit</a>${next && next.id !== m.id ? `<a class="btn primary" href="#/misi/${next.id}">Misi berikutnya: ${u.esc(next.title)} ›</a>` : ""}</span></div>`;
    const record = (s, row, score, heard) => {
      S.state.speaking[s.zh] = Math.max(S.state.speaking[s.zh] || 0, score);
      if (score >= 70) S.incFlag("speak");
      S.save();
      u.$(".res", row).innerHTML = `${heard != null ? `Terdengar: <span class="zh">${u.esc(heard || "(tidak terdengar)")}</span> · ` : ""}Skor: <span class="score" style="color:var(--${score >= 70 ? "good" : "warn"})">${score}</span>`;
    };
    u.$$(".speak-item", body).forEach((row) => {
      const s = sents[+row.dataset.k], rec = u.$(".rec", row);
      if (rec) rec.onclick = async () => {
        rec.classList.add("rec-on");
        try {
          const alts = await App.audio.recognize(), tgt = u.onlyHan(s.zh);
          let best = 0, heard = alts[0] || "";
          for (const a of alts) { const v = u.similarity(tgt, u.onlyHan(a)); if (v > best) { best = v; heard = a; } }
          record(s, row, Math.round(best * 100), heard);
        } catch (e) { u.toast(e.message === "not-allowed" ? "Izin mikrofon ditolak. Izinkan di pengaturan browser." : `Pengenalan suara gagal (${e.message}). Coba lagi.`); }
        rec.classList.remove("rec-on");
      };
      u.$$(".self", row).forEach((b) => b.onclick = () => record(s, row, +b.dataset.v, null));
    });
  }

  return { render, missionCard, grammarCard, legendHTML, spaced };
})();
