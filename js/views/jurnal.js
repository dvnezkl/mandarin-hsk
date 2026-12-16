/* =========================================================
   Halaman: Jurnal & Statistik
   - Waktu di aplikasi tercatat otomatis.
   - Belajar di luar aplikasi (drama, lagu, tutor, buku) dicatat manual.
   ========================================================= */
App.views = App.views || {};
App.views.jurnal = {
  render(el, params) {
    const u = App.u, S = App.store, st = S.state, C = App.charts;
    const period = +(params[0] || 30);
    const today = u.dayKey(), d = S.day(today);

    const keys = []; for (let i = period - 1; i >= 0; i--) keys.push(u.addDays(today, -i));
    const totals = Object.fromEntries(S.SKILLS.map((s) => [s, 0]));
    keys.forEach((k) => { const v = S.daySkillSeconds(k); for (const s in v) totals[s] += v[s]; });
    const activeDays = keys.filter((k) => S.isActive(k)).length;
    const goalDays = keys.filter((k) => S.daySeconds(k) >= st.settings.dailyGoal * 60).length;
    const totalSec = Object.values(totals).reduce((a, b) => a + b, 0);

    const presets = [
      ["", "Nonton drama/kartun Mandarin", "listening", 20], ["", "Dengar lagu/podcast Mandarin", "listening", 10],
      ["", "Ngobrol dengan tutor/teman", "speaking", 30], ["", "Buku teks / graded reader", "reading", 20],
      ["", "Latihan menulis di kertas", "writing", 15], ["", "Aplikasi kosakata lain", "vocab", 10]
    ];

    el.innerHTML = `
      <div class="page-head"><div><h1>Jurnal & Statistik</h1><p>Yang diukur, akan membaik. Waktu di aplikasi tercatat otomatis — catat juga belajar di luar aplikasi.</p></div>
        <div class="row">${[7, 30, 90].map((p) => `<a class="btn sm ${p === period ? "primary" : ""}" href="#/jurnal/${p}">${p} hari</a>`).join("")}</div></div>

      <div class="grid g4">
        <div class="card stat"><div class="k">Total ${period} hari</div><div class="v">${u.fmtMin(totalSec)}</div><div class="small muted">rata-rata ${Math.round(totalSec / 60 / period)} mnt/hari</div></div>
        <div class="card stat"><div class="k">Hari aktif</div><div class="v">${activeDays}<small> / ${period}</small></div><div class="progress"><i style="width:${(activeDays / period) * 100}%"></i></div></div>
        <div class="card stat"><div class="k">Hari capai target</div><div class="v">${goalDays}<small> / ${period}</small></div><div class="progress good"><i style="width:${(goalDays / period) * 100}%"></i></div></div>
        <div class="card stat"><div class="k">Streak sekarang · terbaik</div><div class="v">${S.streak()}<small> · ${S.longestStreak()} hari</small></div></div>
      </div>

      <div class="grid g2" style="margin-top:16px">
        <div class="card">
          <h2>Catat belajar di luar aplikasi</h2>
          <div class="row" style="margin-bottom:10px">${presets.map((p, i) => `<button class="btn sm" data-pre="${i}" title="${p[1]} · ${p[3]} mnt">${p[0]} ${p[1].split(" ")[0]} ${p[3]}′</button>`).join("")}</div>
          <form id="logForm" class="grid g2" style="gap:10px">
            <label class="field">Tanggal<input type="date" name="date" value="${today}" max="${today}"></label>
            <label class="field">Skill<select name="skill">${HSK.skills.map((s) => `<option value="${s.id}">${s.name}</option>`).join("")}</select></label>
            <label class="field">Menit<input type="number" name="min" min="1" max="600" value="15" required></label>
            <label class="field">Catatan<input type="text" name="note" placeholder="mis. Nonton 'Peppa Pig' versi Mandarin"></label>
            <div><button class="btn primary" type="submit">Simpan catatan</button></div>
          </form>
        </div>
        <div class="card">
          <h2>Refleksi hari ini</h2>
          <p class="small muted">Tulis 1–3 kalimat: apa yang dipelajari, apa yang sulit, apa rencana besok. Coba tulis dengan kata Mandarin yang sudah kamu tahu!</p>
          <textarea id="note" rows="5" aria-label="Catatan belajar hari ini" placeholder="今天我学习了… / Hari ini aku belajar…">${u.esc(d.note || "")}</textarea>
          <p class="small faint" id="noteSaved"></p>
        </div>
      </div>

      <div class="card" style="margin-top:16px"><div class="card-title"><h2>Menit per hari per skill (${period} hari)</h2></div><div id="bars"></div></div>
      <div class="grid g2" style="margin-top:16px">
        <div class="card"><h2>Keseimbangan skill (${period} hari)</h2><p class="small muted">Idealnya tidak ada skill yang tertinggal jauh — terutama Mendengar & Berbicara.</p><div id="skillBars"></div></div>
        <div class="card"><h2>Pertumbuhan kosakata (30 hari)</h2><div id="vLine"></div></div>
      </div>
      <div class="card" style="margin-top:16px"><div class="card-title"><h2>Kalender setahun</h2></div><div id="heat"></div></div>

      <div class="card" style="margin-top:16px">
        <div class="card-title"><h2>Catatan manual</h2><button class="btn sm" id="csv">${u.ic("download")} Ekspor CSV harian</button></div>
        ${st.log.length ? `<div class="tbl-wrap" tabindex="0" role="region" aria-label="Tabel (bisa digulir)"><table class="tbl"><tr><th>Tanggal</th><th>Skill</th><th>Menit</th><th>Catatan</th><th></th></tr>
          ${st.log.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 60).map((l) => { const s = HSK.skills.find((x) => x.id === l.skill) || { icon: "", name: l.skill };
            return `<tr><td>${u.fmtDay(l.date)}</td><td>${s.name}</td><td>${l.min}</td><td>${u.esc(l.note || "")}</td><td><button class="btn sm ghost" data-del="${l.id}" title="Hapus" aria-label="Hapus">${u.ic("trash")}</button></td></tr>`; }).join("")}</table></div>`
          : `<p class="muted">Belum ada catatan manual.</p>`}
      </div>`;

    const days = period <= 7 ? 7 : period <= 30 ? 30 : 90;
    if (days <= 30) C.stackedDays(u.$("#bars", el), { days, goalMin: st.settings.dailyGoal });
    else weekly(u.$("#bars", el));
    C.skillBars(u.$("#skillBars", el), totals);
    C.vocabLine(u.$("#vLine", el), { days: 30 });
    C.heatmap(u.$("#heat", el), { weeks: 53, goalMin: st.settings.dailyGoal });

    const form = u.$("#logForm", el);
    u.$$("[data-pre]", el).forEach((b) => b.onclick = () => { const p = presets[+b.dataset.pre]; form.skill.value = p[2]; form.min.value = p[3]; form.note.value = p[1]; form.min.focus(); });
    form.onsubmit = (e) => {
      e.preventDefault();
      const min = +form.min.value; if (!min) return;
      S.addLog({ date: form.date.value || today, skill: form.skill.value, min, note: form.note.value.trim() });
      u.toast(`${min} menit dicatat`); App.go(location.hash || "#/jurnal");
    };
    let nt; u.$("#note", el).oninput = (e) => { clearTimeout(nt); nt = setTimeout(() => { S.day(today).note = e.target.value; S.save(); u.$("#noteSaved", el).textContent = "Tersimpan ✓"; }, 500); };
    u.$$("[data-del]", el).forEach((b) => b.onclick = () => { if (confirm("Hapus catatan ini?")) { S.removeLog(b.dataset.del); App.go(location.hash); } });
    u.$("#csv", el).onclick = () => {
      const all = new Set([...Object.keys(st.days), ...st.log.map((l) => l.date)]);
      const rows = [["tanggal", ...HSK.skills.map((s) => s.id + "_menit"), "total_menit", "review_kartu", "kata_baru", "refleksi"]];
      [...all].sort().forEach((k) => { const v = S.daySkillSeconds(k), dd = st.days[k] || {};
        rows.push([k, ...S.SKILLS.map((s) => (v[s] / 60).toFixed(1)), (S.daySeconds(k) / 60).toFixed(1), dd.reviews || 0, dd.newWords || 0, `"${(dd.note || "").replace(/"/g, '""')}"`]); });
      u.download(`jurnal-mandarin-${today}.csv`, rows.map((r) => r.join(",")).join("\n"), "text/csv");
    };

    /* 90 hari → agregasi mingguan */
    function weekly(target) {
      const W = Math.max(300, Math.round(target.clientWidth || 520)), H = 200, pl = 34, pb = 26, pt = 10, weeks = 13;
      const data = [];
      for (let w = weeks - 1; w >= 0; w--) {
        const v = Object.fromEntries(S.SKILLS.map((s) => [s, 0]));
        for (let dd = 0; dd < 7; dd++) { const k = u.addDays(today, -(w * 7 + dd)); const x = S.daySkillSeconds(k); for (const s in x) v[s] += x[s]; }
        data.push({ k: u.addDays(today, -(w * 7 + 6)), v });
      }
      const max = Math.max(60, ...data.map((x) => Object.values(x.v).reduce((a, b) => a + b, 0) / 60));
      const y = (m) => H - pb - (m / max) * (H - pb - pt), bw = ((W - pl) / weeks) * 0.6;
      let g = "";
      const step = max > 600 ? 200 : max > 300 ? 100 : 50;
      for (let m = 0; m <= max; m += step) g += `<line x1="${pl}" x2="${W}" y1="${y(m)}" y2="${y(m)}" class="grid-line"/><text x="${pl - 6}" y="${y(m) + 4}" text-anchor="end">${m}</text>`;
      data.forEach((x, i) => {
        const bx = pl + ((W - pl) / weeks) * (i + 0.5) - bw / 2; let acc = 0;
        HSK.skills.forEach((s) => { const m = x.v[s.id] / 60; if (m <= 0) return; g += `<rect x="${bx}" y="${y(acc + m)}" width="${bw}" height="${Math.max(0, y(acc) - y(acc + m) - 1.5)}" fill="var(--s-${s.id})"/>`; acc += m; });
        g += `<rect x="${bx - 4}" y="${pt}" width="${bw + 8}" height="${H - pb - pt}" fill="transparent" data-tip="Minggu mulai ${u.fmtDay(x.k)}<br><b>${Math.round(acc)} menit</b>"/>`;
        if (W > 600 || i % 2 === 0) g += `<text x="${bx + bw / 2}" y="${H - 8}" text-anchor="middle">${u.fmtDay(x.k)}</text>`;
      });
      target.innerHTML = `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg>` + C.legend();
      C.bindTips(target);
    }
  }
};
