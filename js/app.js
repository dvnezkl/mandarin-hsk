/* =========================================================
   Router + bootstrap
   Rute: #/  #/misi/:id/:langkah  #/progres/:tab  #/kurikulum  #/unit/:id/:tab  #/review  #/lab/:bagian
         #/jurnal  #/pengaturan
   ========================================================= */
(function () {
  const u = App.u, S = App.store;
  const view = u.$("#view");

  const routes = {
    "": ["dashboard", App.views.dashboard],
    misi: ["misi", App.views.misi],
    progres: ["progres", App.views.progres],
    kurikulum: ["kurikulum", App.views.kurikulum],
    unit: ["kurikulum", App.views.unit],
    review: ["review", App.views.review],
    lab: ["lab", App.views.lab],
    karakter: ["karakter", App.views.karakter],
    jurnal: ["jurnal", App.views.jurnal],
    pengaturan: ["pengaturan", App.views.pengaturan]
  };

  function applyTheme() {
    const t = S.state.settings.theme;
    if (t === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", t);
  }
  App.applyTheme = applyTheme;

  function render() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const [navKey, v] = routes[parts[0] || ""] || routes[""];
    // Setiap halaman mendapat AbortSignal sendiri (App.viewSignal). Listener global yang
    // didaftarkan dengan { signal: App.viewSignal } dilepas otomatis saat pindah halaman.
    if (viewCtl) viewCtl.abort();
    viewCtl = new AbortController();
    App.viewSignal = viewCtl.signal;
    S.track(null);                 // halaman baru mengatur skill-nya sendiri
    App.audio.stop();
    App.strokes.close();           // pop-up tidak ikut terbawa ke halaman lain
    u.$$(".nav-item").forEach((a) => {
      const on = a.dataset.route === navKey;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    view.innerHTML = "";
    try { v.render(view, parts.slice(1)); }
    catch (e) {
      console.error(e);
      view.innerHTML = `<div class="card"><h1>Halaman ini gagal dimuat</h1>
        <p>Progresmu aman. Coba muat ulang, atau kembali ke <a href="#/">Hari Ini</a>.</p>
        <details class="small"><summary>Detail teknis</summary><pre>${u.esc(e.stack || e)}</pre></details></div>`;
    }
    window.scrollTo(0, 0);
    if (!firstRender) view.focus({ preventScroll: true });   // pembaca layar mulai dari isi halaman baru
    firstRender = false;
    refreshChrome();
  }
  let viewCtl = null, firstRender = true;

  function refreshChrome() {
    const due = S.dueCards().length, b = u.$("#dueBadge");
    b.hidden = !due; b.textContent = due > 99 ? "99+" : due;
    const sec = S.daySeconds(u.dayKey()), goal = S.state.settings.dailyGoal;
    u.$("#navTimer").innerHTML = `<span>Hari ini <b>${Math.floor(sec / 60)}</b>/${goal} mnt</span><span>Beruntun <b>${S.streak()}</b> hari</span>`;
  }
  App.refreshChrome = refreshChrome;
  let tickN = 0;
  App.onTick = () => { if (++tickN % 5 === 0) refreshChrome(); App.onViewTick && App.onViewTick(); };
  App.go = (hash) => { if (location.hash === hash) render(); else location.hash = hash; };

  // Progres diubah di tab lain: tampilkan ulang dengan data terbaru.
  App.onExternalChange = () => { applyTheme(); render(); u.toast("Progres diperbarui dari tab lain."); };

  applyTheme();
  window.addEventListener("hashchange", render);
  render();
  if (S.loadProblem) u.toast(S.loadProblem, 8000);
})();
