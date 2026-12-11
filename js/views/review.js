/* =========================================================
   Halaman: Review SRS (spaced repetition)
   ========================================================= */
App.views = App.views || {};
App.views.review = {
  render(el) {
    const u = App.u, S = App.store, st = S.state;
    S.track("vocab");
    const vs = S.vocabStats();

    /* distribusi interval → histogram ember */
    const buckets = [["Baru (0 hr)", (c) => c.int === 0], ["1–2 hr", (c) => c.int >= 1 && c.int <= 2], ["3–6 hr", (c) => c.int >= 3 && c.int <= 6], ["1–3 mgg", (c) => c.int >= 7 && c.int < 21], ["Dikuasai ≥3 mgg", (c) => c.int >= 21]];
    const cards = Object.values(st.srs);
    const counts = buckets.map(([, f]) => cards.filter(f).length), maxC = Math.max(1, ...counts);
    /* perkiraan beban 7 hari ke depan */
    const fut = []; for (let i = 0; i < 7; i++) { const k = u.addDays(u.dayKey(), i); fut.push([k, cards.filter((c) => (i === 0 ? c.due <= k : c.due === k)).length]); }
    const maxF = Math.max(1, ...fut.map((f) => f[1]));

    el.innerHTML = `
      <div class="page-head"><div><h1>🃏 Review Kartu (SRS)</h1>
        <p>Algoritma <b>spaced repetition</b> (SM-2): kartu yang mudah muncul makin jarang, yang sulit muncul lagi segera. Review setiap hari = memori jangka panjang.</p></div>
        <label class="small row"><input type="checkbox" id="rev" ${st.settings.reverseCards ? "checked" : ""}> Mode terbalik (arti → hanzi)</label></div>
      <div id="revArea"></div>
      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h3>📦 Distribusi kekuatan memori (${cards.length} kartu)</h3>
          ${buckets.map(([n], i) => `<div class="row" style="gap:8px;margin:6px 0"><span style="width:120px" class="small">${n}</span>
            <div style="flex:1;height:14px;background:var(--surface-2);border-radius:4px;overflow:hidden"><div style="height:100%;width:${(counts[i] / maxC) * 100}%;background:var(--h${i === 4 ? 4 : i === 0 ? 1 : Math.min(3, i + 1)});border-radius:0 4px 4px 0"></div></div>
            <span class="small muted" style="width:34px;text-align:right">${counts[i]}</span></div>`).join("")}</div>
        <div class="card"><h3>📅 Beban review 7 hari ke depan</h3>
          <div style="display:flex;align-items:flex-end;gap:8px;height:120px;padding-top:10px">${fut.map(([k, n], i) => `<div style="flex:1;text-align:center" title="${u.fmtDay(k, true)}: ${n} kartu">
            <div class="small muted">${n}</div><div style="height:${(n / maxF) * 80}px;min-height:2px;background:var(--s-vocab);border-radius:4px 4px 0 0"></div>
            <div class="small faint">${i === 0 ? "Hari ini" : u.HARI[u.parseDay(k).getDay()].slice(0, 3)}</div></div>`).join("")}</div></div>
      </div>`;
    u.$("#rev", el).onchange = (e) => { st.settings.reverseCards = e.target.checked; S.save(); App.go("#/review"); };

    const area = u.$("#revArea", el);
    const due = u.shuffle(S.dueCards()).slice(0, 80);
    if (!cards.length) {
      area.innerHTML = `<div class="card" style="text-align:center;padding:40px"><div style="font-size:3rem">🌱</div><h2>Belum ada kartu</h2>
        <p class="muted">Kartu masuk SRS saat kamu mengerjakan langkah <b>🧰 Kosakata</b> sebuah misi.</p><a class="btn primary" href="${App.nextStep().href}">Mulai misi</a></div>`;
      return;
    }
    if (!due.length) {
      area.innerHTML = `<div class="card" style="text-align:center;padding:36px"><div style="font-size:3rem">🎉</div><h2>Semua kartu hari ini sudah direview!</h2>
        <p class="muted">${vs.learning} kata di SRS · ${vs.mastered} dikuasai. Kembali besok — atau latihan bebas (tidak mengubah jadwal).</p>
        <div class="row" style="justify-content:center"><button class="btn" id="free">🔀 Latihan bebas 20 kartu</button><a class="btn primary" href="${App.nextStep().href}">Lanjut pelajaran</a></div></div>`;
      u.$("#free", area).onclick = () => session(u.sample(Object.keys(st.srs), 20), true);
      return;
    }
    session(due, false);

    function session(queue, free) {
      queue = queue.slice();
      const total = queue.length; let doneN = 0, shown = false;
      const reverse = st.settings.reverseCards;
      function show() {
        if (!queue.length) {
          area.innerHTML = `<div class="card" style="text-align:center;padding:36px"><div style="font-size:3rem">✅</div><h2>Sesi selesai — ${total} kartu</h2>
            <p class="muted">Kerja bagus! ${free ? "" : "Jadwal review berikutnya sudah dihitung otomatis."}</p><a class="btn primary" href="#/">Kembali ke Hari Ini</a></div>`;
          App.refreshChrome(); return;
        }
        shown = false;
        const hz = queue[0], w = App.data.wordMap[hz] || { hz, py: "", mean: "?" }, c = st.srs[hz];
        const prevs = [0, 1, 2, 3].map((g) => S.preview(c, g).int);
        const lbl = (n) => n === 0 ? "< 10 mnt" : n === 1 ? "1 hari" : n < 30 ? `${n} hari` : `${Math.round(n / 30)} bln`;
        area.innerHTML = `<div class="flash">
          <div class="quiz-top"><span class="small muted">${doneN}/${total}${free ? " · bebas" : ""}</span><div class="progress"><i style="width:${(doneN / total) * 100}%"></i></div></div>
          <div class="flash-card" id="fc">
            ${reverse ? `<div class="mean" style="font-size:1.5rem;color:var(--text)">${u.esc(w.mean)}</div>` : `<div class="hz">${u.esc(hz)}</div>`}
            <div id="back" class="hidden" style="display:flex;flex-direction:column;align-items:center;gap:6px">
              ${reverse ? `<div class="hz">${u.hzHTML(hz, w.py)}</div>` : ""}
              <div class="py">${u.pyHTML(w.py)}</div>${reverse ? "" : `<div class="mean">${u.esc(w.mean)}</div>`}
              <div id="rvStrokes" class="flash-strokes"></div>
              <div class="flash-bedah">${App.hanzi.breakdown(hz, { compact: true, family: false })}</div>
              <div class="small faint">Unit ${App.data.unitById[w.unit]?.no ?? "-"} · interval sekarang ${c.int} hari</div></div>
            <div id="hint" class="small faint" style="margin-top:10px">Ingat dulu artinya & bunyinya… lalu klik / tekan <kbd>Spasi</kbd></div>
          </div>
          <div class="grade-row hidden" id="grades">
            <button class="btn g0" data-g="0">Lagi<small>${lbl(prevs[0])}</small></button>
            <button class="btn g1" data-g="1">Sulit<small>${lbl(prevs[1])}</small></button>
            <button class="btn g2" data-g="2">Bisa<small>${lbl(prevs[2])}</small></button>
            <button class="btn g3" data-g="3">Mudah<small>${lbl(prevs[3])}</small></button></div>
          <p class="small faint" style="margin-top:10px">Pintasan: <kbd>Spasi</kbd> buka · <kbd>1</kbd>–<kbd>4</kbd> nilai</p></div>`;
        if (!reverse) App.audio.speak(hz);
        u.$("#fc", area).onclick = reveal;
        u.$$("#grades .btn", area).forEach((b) => b.onclick = () => gradeIt(+b.dataset.g));
      }
      function reveal() {
        if (shown) { App.audio.speak(queue[0]); return; }
        shown = true;
        u.$("#back", area).classList.remove("hidden"); u.$("#hint", area).classList.add("hidden"); u.$("#grades", area).classList.remove("hidden");
        App.audio.speak(queue[0]);
        App.strokes.mount(u.$("#rvStrokes", area), queue[0], App.data.wordMap[queue[0]]?.py, { size: 80 });
      }
      function gradeIt(g) {
        if (!shown) return;
        const hz = queue.shift();
        if (!free) S.grade(hz, g);
        if (g === 0) queue.splice(Math.min(queue.length, 3), 0, hz); // muncul lagi sebentar lagi
        else doneN++;
        show();
      }
      const keyH = (e) => {
        if (!area.isConnected) return document.removeEventListener("keydown", keyH);
        if (e.code === "Space") { e.preventDefault(); reveal(); }
        if (["1", "2", "3", "4"].includes(e.key)) gradeIt(+e.key - 1);
      };
      document.addEventListener("keydown", keyH);
      show();
    }
  }
};
