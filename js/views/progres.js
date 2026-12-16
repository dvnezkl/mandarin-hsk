/* =========================================================
   Halaman: Tracker — kosakata, grammar & misi yang sudah dipelajari
   #/progres/kata · #/progres/grammar · #/progres/misi
   ========================================================= */
App.views = App.views || {};
App.views.progres = (function () {
  const u = App.u, S = App.store;
  const filt = { status: "all", unit: "all", q: "" };   // diingat selama sesi
  let gfilt = "all";

  const WSTAT = { none: ["○ Belum", ""], learning: ["◐ Dipelajari", "warn"], mastered: ["● Dikuasai", "good"] };
  function dueText(hz) {
    const c = S.state.srs[hz]; if (!c) return "";
    const d = u.diffDays(u.dayKey(), c.due);
    return d <= 0 ? `<span style="color:var(--warn)">review hari ini</span>` : d === 1 ? "review besok" : `review ${d} hari lagi`;
  }

  function render(el, params) {
    S.track(null);
    const D = App.data, tab = ["kata", "grammar", "misi"].includes(params[0]) ? params[0] : "kata";
    const st = { none: 0, learning: 0, mastered: 0 };
    D.words.forEach((w) => st[S.wordStatus(w.hz)]++);
    const gDone = S.grammarDoneCount(), mDone = D.missions.filter((m) => S.missionDone(m.id)).length;
    const due = S.dueCards().length;

    el.innerHTML = `
      <div class="page-head"><div><h1>Tracker Belajar</h1>
        <p>Semua kata & grammar HSK 1 beserta statusnya, artinya dalam bahasa Indonesia, dan <b>contoh pemakaiannya</b> di kalimat.</p></div></div>
      <div class="grid g4">
        <div class="card stat"><div class="k">Kata dipelajari</div><div class="v">${st.learning + st.mastered}<small> / ${D.words.length}</small></div><div class="progress"><i style="width:${((st.learning + st.mastered) / D.words.length) * 100}%"></i></div></div>
        <div class="card stat"><div class="k">Kata dikuasai (≥${S.MASTER_DAYS} hari)</div><div class="v">${st.mastered}<small> / ${D.words.length}</small></div><div class="progress good"><i style="width:${(st.mastered / D.words.length) * 100}%"></i></div></div>
        <div class="card stat"><div class="k">Grammar dikuasai</div><div class="v">${gDone}<small> / ${D.grammarCount}</small></div><div class="progress"><i style="width:${(gDone / D.grammarCount) * 100}%"></i></div></div>
        <div class="card stat"><div class="k">Misi selesai</div><div class="v">${mDone}<small> / ${D.missions.length}</small></div><div class="progress"><i style="width:${(mDone / D.missions.length) * 100}%"></i></div></div>
      </div>
      ${due ? `<div class="callout warn" style="margin-top:12px">${due} kata perlu direview hari ini. <a href="#/review">Review sekarang ›</a></div>` : ""}
      <div class="tabs" style="margin-top:16px">${[["kata", "Kosakata"], ["grammar", "Grammar"], ["misi", "Misi"]].map(([k, n]) => `<button class="tab ${k === tab ? "active" : ""}" data-t="${k}">${n}</button>`).join("")}</div>
      <div id="trBody"></div>`;
    u.$$(".tab", el).forEach((b) => b.onclick = () => App.go(`#/progres/${b.dataset.t}`));
    ({ kata: words, grammar, misi: missions })[tab](u.$("#trBody", el));
  }

  /* ---------- Kosakata ---------- */
  function words(body) {
    const D = App.data;
    body.innerHTML = `
      <div class="row tr-filters">
        <input type="search" id="q" aria-label="Cari kata" placeholder="Cari hanzi / pinyin / arti…" value="${u.esc(filt.q)}">
        <select id="unit" aria-label="Filter unit"><option value="all">Semua unit</option>${D.units.map((x) => `<option value="${x.id}" ${filt.unit === x.id ? "selected" : ""}>Unit ${x.no} · ${u.esc(x.title)}</option>`).join("")}</select>
        <div class="seg">${[["all", "Semua"], ["none", "Belum"], ["learning", "Dipelajari"], ["mastered", "Dikuasai"], ["due", "Review hari ini"]].map(([k, n]) => `<button class="seg-b ${filt.status === k ? "active" : ""}" data-s="${k}">${n}</button>`).join("")}</div>
      </div>
      <p class="small muted" id="cnt"></p>
      <div id="list"></div>`;
    const list = u.$("#list", body);
    const strip = (s) => u.stripTone ? u.stripTone(s).toLowerCase() : s.toLowerCase();
    const draw = () => {
      const q = filt.q.trim().toLowerCase(), today = u.dayKey();
      const rows = D.words.filter((w) => {
        if (filt.unit !== "all" && w.unit !== filt.unit) return false;
        const s = S.wordStatus(w.hz);
        if (filt.status === "due") { const c = S.state.srs[w.hz]; if (!c || c.due > today) return false; }
        else if (filt.status !== "all" && s !== filt.status) return false;
        if (q && !(w.hz.includes(q) || w.mean.toLowerCase().includes(q) || strip(w.py).replace(/\s/g, "").includes(strip(q).replace(/\s/g, "")))) return false;
        return true;
      });
      u.$("#cnt", body).textContent = `${rows.length} kata`;
      let lastUnit = null;
      list.innerHTML = rows.map((w) => {
        const un = D.unitById[w.unit], s = S.wordStatus(w.hz), ex = D.exampleFor(w.hz), m = D.missionOfWord[w.hz];
        const head = w.unit !== lastUnit ? `<h3 class="tr-unit">Unit ${un.no} · ${u.esc(un.title)}</h3>` : "";
        lastUnit = w.unit;
        return `${head}<div class="tr-row">
          <button class="tr-hz" data-say="${w.hz}" title="Dengar">${u.hzHTML(w.hz, w.py)}</button>
          <div class="tr-main"><div>${u.pyHTML(w.py)} <span class="tag-pos">${w.pos}</span></div><div class="tr-mean"><span class="idb">ID</span> ${u.esc(w.mean)}</div><button class="tool-f sm" data-stroke="${w.hz}">${App.hanzi.formula(w.hz)}</button>${App.hanzi.cedLine(w.hz)}
            ${ex ? `<div class="tr-ex"><button class="icon-btn sm" data-say="${u.esc(ex[0])}" aria-label="Dengarkan">${u.ic("sound")}</button><span><span class="zh">${u.esc(ex[0])}</span> <span class="small muted">${u.esc(ex[1])}</span><br><span class="small faint">${u.esc(ex[2])}</span></span></div>` : ""}</div>
          <div class="tr-side"><span class="pill ${WSTAT[s][1]}">${WSTAT[s][0]}</span><div class="small faint">${dueText(w.hz)}</div>
            ${m ? `<a class="small" href="#/misi/${m.id}">Misi ${m.no}</a>` : ""}
            <button class="btn sm" data-stroke="${w.hz}" aria-label="Urutan goresan">${u.ic("pen")}</button></div></div>`;
      }).join("") || `<p class="muted">Tidak ada kata yang cocok.</p>`;
    };
    u.$("#q", body).oninput = (e) => { filt.q = e.target.value; draw(); };
    u.$("#unit", body).onchange = (e) => { filt.unit = e.target.value; draw(); };
    u.$$(".seg-b", body).forEach((b) => b.onclick = () => { filt.status = b.dataset.s; u.$$(".seg-b", body).forEach((x) => x.classList.toggle("active", x === b)); draw(); });
    draw();
  }

  /* ---------- Grammar ---------- */
  function grammar(body) {
    const D = App.data, F = App.views.unit.formulaHTML, H = App.hanzi;
    const pill = (s) => s === "done" ? `<span class="pill good">● Dikuasai</span>` : s === "partial" ? `<span class="pill warn">◐ Sedang dilatih</span>` : `<span class="pill">○ Belum</span>`;
    const qaIds = Object.keys(HSK.grammarQA || {});
    const qaDone = qaIds.filter((g) => S.grammarStatus(g) === "done").length;
    const doneSet = new Set(D.missions.filter((m) => S.missionDone(m.id)).map((m) => m.id));
    body.innerHTML = `
      <div class="grid g2" style="margin-bottom:10px">
        <div class="callout info"><b>Pola tanya yang sudah bisa kamu jawab:</b> ${qaDone} / ${qaIds.length}. Setiap pola tanya menunjukkan <b>cara bertanya → cara menjawab</b>.</div>
        <div class="callout info"><b>Penerapan</b> = berapa kalimat di tantangan misi yang memakai pola itu (dari misi yang sudah selesai / semua misi).</div>
      </div>
      ${App.views.misi.legendHTML()}
      <div class="row" style="margin:8px 0"><div class="seg">${[["all", "Semua"], ["qa", "Pola tanya"], ["done", "Dikuasai"], ["todo", "Belum"], ["syl", "Silabus resmi (70)"]].map(([k, n]) => `<button class="seg-b ${gfilt === k ? "active" : ""}" data-g="${k}">${n}</button>`).join("")}</div></div>
      <div id="gList"></div>`;
    const draw = () => {
      if (gfilt === "syl") { u.$("#gList", body).innerHTML = App.syl.table(); return; }
      u.$("#gList", body).innerHTML = D.units.map((un) => {
        const rows = un.grammar.filter((g) => {
          const st = S.grammarStatus(g.id);
          return gfilt === "all" || (gfilt === "qa" && HSK.grammarQA[g.id]) || (gfilt === "done" && st === "done") || (gfilt === "todo" && st !== "done");
        });
        if (!rows.length) return "";
        return `<h3 class="tr-unit">Unit ${un.no} · ${u.esc(un.title)}</h3>` + rows.map((g) => {
          const m = D.missionOfGrammar[g.id], qa = HSK.grammarQA[g.id], ex = g.examples[0];
          const apps = H.applications(g.id), appsDone = apps.filter((x) => doneSet.has(x.m.id));
          return `<div class="tr-row g" ${m ? `data-nw-mis="${m.id}" data-nw-box` : ""}>
            <div class="tr-main"><b>${u.esc(g.title)}</b>
              <div class="formula sm" style="margin:6px 0">${F(g.formula)}</div>
              ${App.syl.cite(g.id)}
              <div class="small muted">${u.esc(g.explain)}</div>
              ${qa ? `<div class="qa-mini"><span class="qa-tag q">Tanya</span> <span class="formula sm" style="display:inline-flex;margin:0">${F(qa.ask)}</span>
                <span class="qa-tag a">Jawab</span> <span class="small">${u.esc(qa.answer)}</span></div>
                ${H.structure(qa.pairs[0][0], { py: qa.pairs[0][1], id: qa.pairs[0][2] })}${H.structure(qa.pairs[0][3], { py: qa.pairs[0][4], id: qa.pairs[0][5] })}`
              : H.structure(ex[0], { py: ex[1], id: ex[2] })}
              ${apps.length ? `<details class="tr-apps"><summary>Diterapkan di ${appsDone.length} / ${apps.length} kalimat misi</summary>
                ${apps.slice(0, 12).map((x) => `<div class="small muted" style="margin-top:6px">Misi ${x.m.no}${doneSet.has(x.m.id) ? " ✓" : ""} · ${u.esc(x.id)}</div>${H.structure(x.zh, { py: x.py })}`).join("")}
                ${apps.length > 12 ? `<div class="small faint">… dan ${apps.length - 12} kalimat lagi</div>` : ""}</details>` : ""}
            </div>
            <div class="tr-side">${pill(S.grammarStatus(g.id))}${m ? `<a class="small" href="#/misi/${m.id}/pola">Misi ${m.no}</a>` : ""}
              ${apps.length ? `<div class="app-meter" title="Kalimat yang memakai pola ini"><i style="width:${(appsDone.length / apps.length) * 100}%"></i></div><div class="small faint">${appsDone.length}/${apps.length} kalimat</div>` : ""}</div></div>`;
        }).join("");
      }).join("") || `<p class="muted">Tidak ada pola yang cocok.</p>`;
    };
    u.$$("[data-g]", body).forEach((b) => b.onclick = () => { gfilt = b.dataset.g; u.$$("[data-g]", body).forEach((x) => x.classList.toggle("active", x === b)); draw(); });
    draw();
  }

  /* ---------- Misi ---------- */
  function missions(body) {
    const D = App.data, next = D.missions.find((m) => !S.missionDone(m.id));
    body.innerHTML = D.units.map((un) => `<h3 class="tr-unit">Unit ${un.no} · ${u.esc(un.title)}</h3>
      <div class="mis-grid">${(D.missionsOfUnit[un.id] || []).map((m) => App.views.misi.missionCard(m, next && next.id === m.id)).join("")}</div>`).join("");
  }

  return { render };
})();
