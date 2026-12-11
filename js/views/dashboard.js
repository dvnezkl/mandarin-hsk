/* =========================================================
   Halaman: Hari Ini (dashboard)
   ========================================================= */
App.views = App.views || {};

/* Langkah berikutnya dalam kurikulum (dipakai di beberapa halaman) */
App.nextStep = function () {
  const S = App.store, st = S.state;
  const p0 = HSK.phase0.find((p) => !st.phase0[p.id]);
  if (p0) return { title: `Fase 0 · ${p0.title}`, sub: p0.goal, href: `#/lab/${p0.anchor}`, icon: p0.icon };
  for (const un of App.data.units) {
    const prog = S.unitProgress(un.id);
    const k = prog.indexOf(false);
    if (k >= 0) {
      const sk = HSK.skills[k];
      return { title: `Unit ${un.no} · ${un.title}`, sub: `Lanjut: ${sk.icon} ${sk.name}`, href: `#/unit/${un.id}/${sk.id}`, icon: un.icon };
    }
  }
  return { title: "HSK 1 selesai! 🎓", sub: "Ulangi review SRS & latihan ujian, lalu lanjut HSK 2.", href: "#/kurikulum", icon: "🎓" };
};

App.views.dashboard = {
  render(el) {
    const u = App.u, S = App.store, st = S.state, C = App.charts;
    const today = u.dayKey(), d = S.day(today), goal = st.settings.dailyGoal;
    const hr = new Date().getHours();
    const greet = hr < 11 ? ["早上好", "Selamat pagi"] : hr < 14 ? ["中午好", "Selamat siang"] : hr < 18 ? ["下午好", "Selamat sore"] : ["晚上好", "Selamat malam"];
    const vs = S.vocabStats(), next = App.nextStep();
    const sec = S.daySeconds(today);

    const missions = [];
    if (vs.learning > 0) missions.push({ title: `Review kartu SRS`, sub: vs.due ? `${vs.due} kartu jatuh tempo hari ini` : `Semua kartu sudah direview ✓`, href: "#/review", done: vs.due === 0, icon: "🃏" });
    missions.push({ title: next.title, sub: next.sub, href: next.href, done: (d.flags.skillDone || 0) > 0, icon: next.icon });
    missions.push({ title: "Kuis nada (10 soal)", sub: "Latih telinga membedakan 4 nada", href: "#/lab/quiz", done: !!d.flags.toneQuiz, icon: "🎵" });
    missions.push({ title: "Shadowing 5 kalimat", sub: `${Math.min(5, d.flags.speak || 0)}/5 — dengar, tirukan, rekam`, href: next.href.startsWith("#/unit") ? next.href.replace(/\/[a-z]+$/, "/speaking") : "#/lab/scope", done: (d.flags.speak || 0) >= 5, icon: "🗣️" });
    missions.push({ title: `Belajar ${goal} menit`, sub: `${Math.floor(sec / 60)} menit tercatat (otomatis + jurnal)`, href: "#/jurnal", done: sec >= goal * 60, icon: "⏱️" });
    const doneCount = missions.filter((m) => m.done).length;

    const wod = App.data.words[(u.diffDays("2026-01-01", today) % App.data.words.length + App.data.words.length) % App.data.words.length];
    const examDays = st.settings.examDate ? u.diffDays(today, st.settings.examDate) : null;
    const unitsDone = App.data.units.filter((x) => S.unitDone(x.id)).length;
    const gramDone = App.data.units.reduce((s, x) => s + ((st.units[x.id] || {}).grammar?.done ? x.grammar.length : 0), 0);
    const totalSec = Object.keys(st.days).reduce((s, k) => s + Object.values(st.days[k].sec).reduce((a, b) => a + b, 0), 0) + st.log.reduce((s, l) => s + l.min * 60, 0);

    el.innerHTML = `
      <div class="page-head">
        <div><div class="crumb">${u.fmtDay(today, true)}</div>
        <h1><span class="zh">${greet[0]}</span>! ${greet[1]} 👋</h1>
        <p>Konsisten sedikit setiap hari mengalahkan banyak sekali-sekali. Selesaikan misi hari ini.</p></div>
        ${examDays !== null && examDays >= 0 ? `<div class="pill accent" style="font-size:.9rem;padding:6px 12px">🎯 Ujian HSK dalam <b>&nbsp;${examDays}&nbsp;</b> hari</div>` : ""}
      </div>

      <div class="grid g2">
        <div class="card">
          <div class="card-title"><h2>✅ Misi Hari Ini</h2><span class="pill ${doneCount === missions.length ? "good" : ""}">${doneCount}/${missions.length}</span></div>
          ${missions.map((m) => `<a class="mission ${m.done ? "done" : ""}" href="${m.href}">
            <span class="chk">${m.done ? "✓" : ""}</span><span style="font-size:1.3rem">${m.icon}</span>
            <span><div class="m-title">${u.esc(m.title)}</div><div class="m-sub">${u.esc(m.sub)}</div></span><span class="go">›</span></a>`).join("")}
        </div>
        <div class="card">
          <div class="hero">
            <div id="ringToday"></div>
            <div>
              <h3 style="margin-bottom:4px">Progres hari ini</h3>
              <p class="muted small" style="margin:0 0 10px">Waktu dihitung otomatis saat kamu aktif di halaman pelajaran (berhenti jika tidak ada aktivitas 90 detik).</p>
              <a class="btn primary" href="${next.href}">▶ Lanjutkan belajar</a>
            </div>
            <div class="streak"><div class="num">🔥${S.streak()}</div><div class="lbl">hari beruntun</div><div class="lbl" style="margin-top:4px">Terbaik: ${S.longestStreak()}</div></div>
          </div>
          <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
          <div class="row" style="align-items:flex-start;gap:16px">
            <button class="icon-btn wod-btn" data-say="${wod.hz}" title="Dengarkan">${u.esc(wod.hz)}</button>
            <div><div class="small faint">KATA HARI INI · Unit ${App.data.unitById[wod.unit].no}</div>
              <div style="font-size:1.15rem">${u.pyHTML(wod.py)}</div><div class="muted">${u.esc(wod.mean)}</div>
              <button class="btn sm" data-stroke="${wod.hz}" style="margin-top:6px">✍️ Urutan goresan</button></div>
          </div>
        </div>
      </div>

      <div class="grid g4" style="margin-top:16px">
        <div class="card stat"><div class="k">🃏 Kata di SRS</div><div class="v">${vs.learning}<small> / 300</small></div><div class="progress"><i style="width:${vs.learning / 3}%"></i></div></div>
        <div class="card stat"><div class="k">🏆 Kata dikuasai (≥${S.MASTER_DAYS} hari)</div><div class="v">${vs.mastered}<small> / 300</small></div><div class="progress good"><i style="width:${vs.mastered / 3}%"></i></div></div>
        <div class="card stat"><div class="k">🧩 Poin grammar lulus</div><div class="v">${gramDone}<small> / ${App.data.grammarCount}</small></div><div class="progress"><i style="width:${(gramDone / App.data.grammarCount) * 100}%"></i></div></div>
        <div class="card stat"><div class="k">📚 Unit selesai · total waktu</div><div class="v">${unitsDone}<small> / ${App.data.units.length} · ${u.fmtMin(totalSec)}</small></div><div class="progress"><i style="width:${(unitsDone / App.data.units.length) * 100}%"></i></div></div>
      </div>

      <div class="grid g2" style="margin-top:16px">
        <div class="card"><div class="card-title"><h2>🕸️ Profil 6 Skill (HSK 1)</h2><a class="small muted" href="#/kurikulum">cara hitung ›</a></div><div id="radar" style="max-width:360px;margin:auto"></div></div>
        <div class="card"><div class="card-title"><h2>📊 Menit belajar 7 hari terakhir</h2></div><div id="weekBars"></div></div>
      </div>

      <div class="card" style="margin-top:16px"><div class="card-title"><h2>🗓️ Konsistensi (20 minggu)</h2><span class="small muted">Hari aktif = ≥ ${S.ACTIVE_MIN} menit</span></div><div id="heat"></div></div>
    `;
    C.ring(u.$("#ringToday", el), sec / 60, goal, { label: `${Math.floor(sec / 60)}`, sub: `/ ${goal} menit` });
    C.radar(u.$("#radar", el), S.mastery());
    C.stackedDays(u.$("#weekBars", el), { days: 7, goalMin: goal });
    C.heatmap(u.$("#heat", el), { weeks: 20, goalMin: goal });
  }
};
