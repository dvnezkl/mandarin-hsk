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
    S.track(null);                 // halaman baru mengatur skill-nya sendiri
    App.audio.stop();
    u.$$(".nav-item").forEach((a) => a.classList.toggle("active", a.dataset.route === navKey));
    view.innerHTML = "";
    try { v.render(view, parts.slice(1)); }
    catch (e) { console.error(e); view.innerHTML = `<div class="card"><h2>Terjadi kesalahan</h2><pre class="small">${u.esc(e.stack || e)}</pre></div>`; }
    window.scrollTo(0, 0);
    refreshChrome();
  }

  function refreshChrome() {
    const due = S.dueCards().length, b = u.$("#dueBadge");
    b.hidden = !due; b.textContent = due > 99 ? "99+" : due;
    const sec = S.daySeconds(u.dayKey()), goal = S.state.settings.dailyGoal;
    u.$("#navTimer").innerHTML = `⏱️ Hari ini <b>${Math.floor(sec / 60)}</b>/${goal} mnt<br>🔥 Streak <b>${S.streak()}</b> hari`;
  }
  App.refreshChrome = refreshChrome;
  let tickN = 0;
  App.onTick = () => { if (++tickN % 5 === 0) refreshChrome(); App.onViewTick && App.onViewTick(); };
  App.go = (hash) => { if (location.hash === hash) render(); else location.hash = hash; };

  applyTheme();
  window.addEventListener("hashchange", render);
  render();
})();
