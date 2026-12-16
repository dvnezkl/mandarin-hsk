/* =====================================================================
   App.syl — menghubungkan poin grammar aplikasi dengan daftar grammar
   resmi HSK 1 (HSK.syllabus, dari 《中文水平考试 HSK 考试大纲》 hlm. 308–310).
   ===================================================================== */
App.syl = (() => {
  const Y = () => HSK.syllabus;
  const esc = (s) => App.u.esc(String(s == null ? "" : s));
  const item = (n) => { const r = Y().items[n - 1]; return { no: r[0], cat: r[1], name: r[2], det: r[3], content: r[4], page: r[5], id: r[6] }; };
  const zh = (it) => [it.name, it.det].filter(Boolean).join(" · ") + (it.content ? "：" + it.content : "");
  const srcLink = () => `<a href="${Y().src.url}" target="_blank" rel="noopener">《${esc(Y().src.title)}》</a>`;

  /* baris rujukan untuk satu poin grammar aplikasi */
  function cite(gid) {
    const m = Y().map[gid];
    if (!m) return "";
    if (m[0] === "x") return `<div class="syl x"><span class="syl-k">${App.u.ic("alert")} Bukan poin grammar HSK 1 di silabus resmi</span><div class="small">${esc(m[2])}</div></div>`;
    return `<div class="syl"><span class="syl-k">Silabus resmi HSK 1</span>
      ${m[1].map(item).map((it) => `<span class="syl-it"><b>#${it.no}</b> <span class="zh">${esc(zh(it))}</span> <small class="faint">· ${esc(it.id)} · hlm. ${it.page}</small></span>`).join("")}
      ${m[0] === "c" ? `<div class="small faint">Pola ini contoh khusus dari poin di atas. ${esc(m[2] || "")}</div>` : m[2] ? `<div class="small faint">${esc(m[2])}</div>` : ""}</div>`;
  }

  /* status setiap poin resmi: khusus / contoh / dasar */
  function coverage() {
    const out = Y().items.map((r) => ({ it: item(r[0]), l: [], c: [] }));
    for (const [gid, m] of Object.entries(Y().map)) for (const n of m[1]) out[n - 1][m[0] === "c" ? "c" : "l"].push(gid);
    for (const o of out) o.st = o.l.length ? "l" : o.c.length ? "c" : Y().base.includes(o.it.no) ? "b" : "-";
    return out;
  }

  /* tabel 70 poin untuk Tracker */
  function table() {
    const D = App.data, cov = coverage();
    const n = (s) => cov.filter((o) => o.st === s).length;
    const ST = { l: ["good", "Ada polanya"], c: ["", "Lewat contoh"], b: ["", "Konsep dasar"], "-": ["warn", "Belum"] };
    const link = (gid) => { const g = D.grammarById[gid], m = D.missionOfGrammar[gid]; return g ? `<a class="syl-ln" href="${m ? `#/misi/${m.id}/pola` : "#/progres/grammar"}">${m ? `${m.icon} M${m.no} · ` : ""}${esc(g.title)}</a>` : ""; };
    const extra = Object.entries(Y().map).filter(([, m]) => m[0] === "x");
    let cat = "";
    return `<div class="callout info syl-src"><b>Sumber:</b> ${srcLink()} (${esc(Y().src.en)}), ${esc(Y().src.publisher)} · ${esc(Y().src.date)} · ${esc(Y().src.part)}, hlm. ${Y().src.pages}.
        Teks Mandarin dikutip apa adanya; label Indonesia adalah terjemahan AI. Penjelasan pola di aplikasi ditulis AI — silabus hanya berisi daftar ini, tanpa penjelasan.
        <div class="syl-sum"><span class="pill good">${n("l")} ada polanya</span><span class="pill">${n("c")} lewat contoh</span><span class="pill">${n("b")} konsep dasar</span><span class="pill ${n("-") ? "warn" : ""}">${n("-")} belum</span><span class="faint small">dari ${cov.length} poin resmi HSK 1</span></div></div>
      <div class="syl-tbl">${cov.map((o) => {
        const head = o.it.cat !== cat ? `<h3 class="tr-unit">${esc((cat = o.it.cat))}</h3>` : "";
        return head + `<div class="syl-row">
          <div class="syl-no">#${o.it.no}<small>hlm. ${o.it.page}</small></div>
          <div class="syl-main"><div class="zh">${esc(zh(o.it))}</div><div class="small muted">${esc(o.it.id)}</div>
            ${o.l.length || o.c.length ? `<div class="syl-links">${[...o.l, ...o.c].map(link).join("")}</div>` : o.st === "b" ? `<div class="small faint">Konsep dasar tata kalimat; tidak dijadikan pola tersendiri. Terlihat di warna struktur kalimat (subjek, objek, …).</div>` : ""}</div>
          <div class="syl-st"><span class="pill ${ST[o.st][0]}">${ST[o.st][1]}</span></div></div>`;
      }).join("")}</div>
      ${extra.length ? `<h3 class="tr-unit">Ada di aplikasi, bukan poin grammar HSK 1</h3>${extra.map(([gid, m]) => `<div class="syl-row"><div class="syl-no">—</div><div class="syl-main">${link(gid)}<div class="small muted">${esc(m[2])}</div></div><div class="syl-st"><span class="pill">Tambahan</span></div></div>`).join("")}` : ""}`;
  }

  return { item, cite, coverage, table };
})();
