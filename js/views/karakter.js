/* =========================================================
   Halaman: Karakter — ala HanziCraft (fokus baca & tulis)
   #/karakter/frekuensi · #/karakter/komponen · #/karakter/bunyi · #/karakter/mirip
   Data: HSK.hzx (js/data/hzextra.js) — Jun Da & Make Me a Hanzi.
   ========================================================= */
App.views = App.views || {};
App.views.karakter = (function () {
  const u = App.u, S = App.store;
  const TABS = [["frekuensi", "📊 Frekuensi"], ["komponen", "🧩 Komponen"], ["bunyi", "🔊 Seri bunyi"], ["mirip", "👯 Mirip bentuk"]];
  let only = "all";

  const X = () => HSK.hzx;
  const pyOf = (c) => (HSK.hanzi[c] || [])[0] || (X().py[c] || "");
  const meanOf = (c) => (HSK.hanzi[c] || [])[1] || "";
  const known = (c) => App.data.wordsWithChar(c).some((w) => S.wordStatus(w.hz) !== "none");
  const chip = (c, extra = "") => `<button class="kc ${known(c) ? "known" : ""}" data-stroke="${c}" title="${u.esc(pyOf(c))} · ${u.esc(meanOf(c))}">
      <span class="zh">${c}</span><small>${u.esc(pyOf(c))}</small>${extra}</button>`;

  function render(el, params) {
    S.track(null);
    const tab = TABS.some(([k]) => k === params[0]) ? params[0] : "frekuensi";
    const all = Object.keys(HSK.hanzi), nk = all.filter(known).length;
    el.innerHTML = `
      <div class="page-head"><div><h1>🈶 Karakter HSK 1</h1>
        <p>${all.length} karakter HSK 1 dilihat dari sisi <b>baca & tulis</b>: seberapa sering dipakai, komponen apa yang berulang, komponen bunyi yang sama, dan karakter yang mirip bentuk. Klik karakter untuk melihat urutan goresan & bedah hanzi.</p></div></div>
      <div class="callout info">📚 <b>Sumber:</b> frekuensi dari daftar <i>Modern Chinese</i> milik <a href="https://lingua.mtsu.edu/chinese-computing/statistics/char/list.php?Which=MO" target="_blank" rel="noopener">Jun Da (笪骏)</a> (9.933 karakter, data 2004). Radikal, dekomposisi & komponen bunyi dari <a href="https://github.com/skishore/makemeahanzi" target="_blank" rel="noopener">Make Me a Hanzi</a> (dari Unihan & CJKlib). Komponen produktif, seri bunyi & kemiripan <b>dihitung</b> dari data itu, bukan diambil dari kamus. Terinspirasi dari <a href="https://hanzicraft.com" target="_blank" rel="noopener">HanziCraft</a>.
        <div class="small" style="margin-top:6px">Karakter bertanda hijau sudah kamu temui di kata yang dipelajari (${nk}/${all.length}).</div></div>
      <div class="tabs" style="margin-top:14px">${TABS.map(([k, n]) => `<a class="tab ${k === tab ? "active" : ""}" href="#/karakter/${k}">${n}</a>`).join("")}</div>
      <div class="row" style="margin:8px 0"><div class="seg">${[["all", "Semua"], ["known", "Sudah ditemui"], ["new", "Belum"]].map(([k, n]) => `<button class="seg-b ${only === k ? "active" : ""}" data-o="${k}">${n}</button>`).join("")}</div></div>
      <div id="kBody"></div>`;
    const draw = () => { u.$("#kBody", el).innerHTML = ({ frekuensi, komponen, bunyi, mirip })[tab](); };
    u.$$("[data-o]", el).forEach((b) => b.onclick = () => { only = b.dataset.o; u.$$("[data-o]", el).forEach((x) => x.classList.toggle("active", x === b)); draw(); });
    draw();
  }
  const pass = (c) => only === "all" || (only === "known" ? known(c) : !known(c));

  function frekuensi() {
    const F = X().freq, cs = Object.keys(F).filter(pass).sort((a, b) => F[a] - F[b]);
    const bands = [[100, "100 karakter paling sering"], [500, "peringkat 101–500"], [1000, "peringkat 501–1.000"], [2000, "peringkat 1.001–2.000"], [1e9, "di atas 2.000"]];
    let lo = 0;
    return bands.map(([hi, name]) => {
      const g = cs.filter((c) => F[c] > lo && F[c] <= hi); lo = hi;
      return g.length ? `<h3 class="tr-unit">${name} <span class="faint small">(${g.length})</span></h3><div class="kgrid">${g.map((c) => chip(c, `<i class="kr">#${F[c]}</i>`)).join("")}</div>` : "";
    }).join("") || `<p class="muted">Tidak ada karakter.</p>`;
  }

  function komponen() {
    return `<p class="small muted">Komponen (tingkat pertama dekomposisi) yang muncul di ≥ 3 karakter HSK 1. Kenali satu komponen → lebih mudah mengingat banyak karakter.</p>` +
      X().prod.map(([p, cs]) => {
        const g = cs.filter(pass); if (!g.length) return "";
        return `<div class="krow"><div class="kcomp"><span class="zh">${u.esc(p)}</span><small>${u.esc(X().py[p] || "")}</small><b>${cs.length}</b></div><div class="kgrid">${g.map((c) => chip(c)).join("")}</div></div>`;
      }).join("");
  }

  function bunyi() {
    const E = Object.entries(X().phon).sort((a, b) => b[1][1].length - a[1][1].length || b[1][2] - a[1][2]);
    const row = ([p, [ppy, cs, n]]) => {
      const g = cs.filter(pass); if (!g.length) return "";
      return `<div class="krow"><div class="kcomp"><span class="zh">${u.esc(p)}</span><small>${u.esc(ppy)}</small><b title="karakter di dataset yang memakai komponen bunyi ini">${n}</b></div><div class="kgrid">${g.map((c) => chip(c)).join("")}</div></div>`;
    };
    const multi = E.filter((e) => e[1][1].length > 1), single = E.filter((e) => e[1][1].length === 1);
    return `<p class="small muted">Karakter jenis <b>makna + bunyi</b> memakai satu komponen sebagai petunjuk bunyi (menurut Make Me a Hanzi). Bandingkan pinyinnya: bunyinya sering mirip, tapi tidak selalu sama. Angka = jumlah karakter di seluruh dataset yang memakai komponen bunyi itu.</p>
      <h3 class="tr-unit">Dipakai ≥ 2 karakter HSK 1</h3>${multi.map(row).join("")}
      <h3 class="tr-unit">Dipakai 1 karakter HSK 1</h3>${single.map(row).join("")}`;
  }

  function mirip() {
    const S2 = X().sim, cs = Object.keys(S2).filter(pass).sort((a, b) => X().freq[a] - X().freq[b]);
    return `<p class="small muted">Dihitung dari dekomposisi: tata letak sama dengan satu komponen sama (bukan radikal) di posisi yang sama, atau satu karakter menjadi komponen karakter lain. Komponen yang sama ditulis di bawah tiap karakter.</p>` +
      cs.map((c) => `<div class="krow"><div class="kcomp main" data-stroke="${c}"><span class="zh">${c}</span><small>${u.esc(pyOf(c))}</small></div><div class="kgrid">${S2[c].map(([o, w]) => chip(o, `<i class="kr">${u.esc(w)}</i>`)).join("")}</div></div>`).join("");
  }

  return { render };
})();
