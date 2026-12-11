/* =========================================================
   Halaman: Kurikulum (peta jalan, unit, metode, estimasi)
   ========================================================= */
App.views = App.views || {};
App.views.kurikulum = {
  render(el) {
    const u = App.u, S = App.store, st = S.state;
    const p0done = HSK.phase0.every((p) => st.phase0[p.id]);
    const h1done = App.data.units.every((x) => S.unitDone(x.id));
    const steps = [
      { label: "0", name: "Fase 0", sub: "Pinyin & nada", state: p0done ? "done" : "active" },
      ...HSK.levels.map((lv, i) => ({ label: lv.level, name: `HSK ${lv.level}`, sub: `${lv.cumWords.toLocaleString("id")} kata`,
        state: i === 0 ? (h1done ? "done" : p0done ? "active" : "") : i === 1 && h1done ? "active" : "" }))
    ];
    const curLevel = h1done ? 2 : 1;

    el.innerHTML = `
      <div class="page-head"><div><h1>🗺️ Kurikulum HSK 3.0</h1>
        <p>Dari nol sampai HSK 6 — disusun mengikuti silabus HSK 3.0 resmi (berlaku untuk ujian sejak 13 Desember 2026).</p></div></div>

      <div class="card"><div class="roadmap">${steps.map((s) => `<div class="rm-step ${s.state}"><div class="rm-dot">${s.state === "done" ? "✓" : s.label}</div><b>${s.name}</b><small>${s.sub}</small></div>`).join("")}</div></div>

      <div class="card">
        <div class="card-title"><h2>🎵 Fase 0 — Fondasi Bunyi & Tulisan</h2><span class="pill">±1–2 minggu</span></div>
        <p class="muted">Jangan dilewati. Nada yang salah dari awal sangat sulit diperbaiki nanti. Semua materi ada di <a href="#/lab">Lab Pinyin</a>.</p>
        <div class="unit-grid">${HSK.phase0.map((p, i) => `<a class="unit-card" href="#/lab/${p.anchor}">
          <div class="u-top"><span class="u-icon">${p.icon}</span><div><div class="u-no">0.${i + 1} ${st.phase0[p.id] ? "· <span style='color:var(--good)'>✓ selesai</span>" : ""}</div><div class="u-title">${p.title}</div></div></div>
          <p class="small muted" style="margin:8px 0 0">${p.goal}</p></a>`).join("")}</div>
      </div>

      <div class="card">
        <div class="card-title"><h2>📚 HSK 1 — 15 Unit · 300 kata · ${App.data.grammarCount} poin grammar</h2><span class="pill">±10–12 minggu @30 mnt/hari</span></div>
        <p class="muted">Setiap unit punya <b>6 skill</b>. Unit selesai bila keenamnya lulus. Warna bar = skill yang sudah lulus:
          ${HSK.skills.map((s) => `<span class="pill"><i style="width:8px;height:8px;border-radius:2px;background:var(--s-${s.id});display:inline-block"></i>${s.name}</span>`).join(" ")}</p>
        <div class="unit-grid">${App.data.units.map((x) => {
          const pr = S.unitProgress(x.id), n = pr.filter(Boolean).length;
          return `<a class="unit-card" href="#/unit/${x.id}">
            <div class="u-top"><span class="u-icon">${x.icon}</span><div><div class="u-no">Unit ${x.no} · ${x.words.length} kata · ${x.grammar.length} grammar ${n === 6 ? "· <span style='color:var(--good)'>✓</span>" : ""}</div><div class="u-title">${u.esc(x.title)}</div></div></div>
            <div class="skill-dots">${HSK.skills.map((s, i) => `<i style="${pr[i] ? `background:var(--s-${s.id})` : ""}" title="${s.name}${pr[i] ? " ✓" : ""}"></i>`).join("")}</div></a>`;
        }).join("")}</div>
      </div>

      <div class="card">
        <h2>🔁 Metode: Siklus Belajar Harian</h2>
        <p class="muted">Dirancang seperti sistem kontrol umpan balik: input → proses → output → ukur → koreksi.</p>
        <div class="flow">
          <div class="flow-step" style="border-top:4px solid var(--s-vocab)"><b>1 · Review SRS</b><small>Ulangi kartu yang jatuh tempo. Algoritma SM-2 menjadwalkan ulang tepat sebelum kamu lupa.</small></div><div class="flow-arrow">→</div>
          <div class="flow-step" style="border-top:4px solid var(--s-grammar)"><b>2 · Input baru</b><small>Kosakata + pola grammar dalam bentuk rumus (S + V + O).</small></div><div class="flow-arrow">→</div>
          <div class="flow-step" style="border-top:4px solid var(--s-reading)"><b>3 · Pemahaman</b><small>Baca dialog & dengarkan audio — input yang bisa dipahami.</small></div><div class="flow-arrow">→</div>
          <div class="flow-step" style="border-top:4px solid var(--s-speaking)"><b>4 · Output</b><small>Shadowing (tirukan & rekam) + menulis hanzi.</small></div><div class="flow-arrow">→</div>
          <div class="flow-step" style="border-top:4px solid var(--s-writing)"><b>5 · Ukur</b><small>Kuis per skill, radar, heatmap. Data → perbaiki titik lemah.</small></div>
        </div>
      </div>

      <div class="grid g2" style="margin-top:16px">
        <div class="card">
          <h2>⏱️ Template 30 menit/hari</h2>
          <table class="tbl"><tr><th>Menit</th><th>Kegiatan</th><th>Skill</th></tr>
            <tr><td>0–8</td><td>Review kartu SRS jatuh tempo</td><td>🃏</td></tr>
            <tr><td>8–16</td><td>Unit: kosakata baru / pola grammar</td><td>🃏 🧩</td></tr>
            <tr><td>16–22</td><td>Unit: dialog membaca + kuis mendengar</td><td>📖 🎧</td></tr>
            <tr><td>22–27</td><td>Shadowing 5 kalimat + kuis nada</td><td>🗣️ 🎧</td></tr>
            <tr><td>27–30</td><td>Tulis 3–5 hanzi baru</td><td>✍️</td></tr></table>
          <h3 style="margin-top:14px">Ritme mingguan</h3>
          <table class="tbl"><tr><td><b>Sen–Jum</b></td><td>Maju 1 skill/hari di unit aktif (≈ 1 unit per 6–7 hari).</td></tr>
            <tr><td><b>Sabtu</b></td><td>Ulangi kuis skill yang skornya terendah; review SRS ekstra.</td></tr>
            <tr><td><b>Minggu</b></td><td>Imersi santai: lagu/kartun/drama Mandarin dengan subtitle → catat di <a href="#/jurnal">Jurnal</a>.</td></tr></table>
        </div>
        <div class="card">
          <h2>🧮 Estimator Waktu</h2>
          <p class="muted small">Perkiraan kasar berdasarkan jam belajar tipikal per jenjang. Ubah menit per hari untuk melihat dampaknya.</p>
          <label class="field" style="max-width:220px">Menit belajar per hari
            <input type="number" id="estMin" min="5" max="300" step="5" value="${st.settings.dailyGoal}"></label>
          <div class="tbl-wrap" style="margin-top:10px"><table class="tbl" id="estTbl"></table></div>
        </div>
      </div>

      <div class="card" style="margin-top:16px">
        <h2>📐 Jenjang HSK 3.0 (resmi)</h2>
        <div class="tbl-wrap"><table class="tbl"><tr><th>Level</th><th>Kata kumulatif</th><th>Kata baru</th><th>Format ujian</th><th>Kemampuan</th></tr>
          ${HSK.levels.map((lv) => `<tr class="${lv.level === curLevel ? "current" : ""}"><td><b>HSK ${lv.level}</b></td><td>${lv.cumWords.toLocaleString("id")}</td><td>+${lv.newWords.toLocaleString("id")}</td><td class="small">${lv.exam}</td><td class="small">${lv.can}</td></tr>`).join("")}
        </table></div>
        <div class="callout info" style="margin-top:12px"><b>Catatan penting:</b> Daftar 300 kata HSK 1 di aplikasi ini mengikuti silabus HSK 3.0 (Nov 2025) — <i>bukan</i> daftar lama HSK 2.0 (150 kata) atau draf 2021 (500 kata). Tes lisan baru wajib mulai HSK 3. Detail format (jumlah soal, nilai lulus) belum dipublikasikan lengkap per Des 2026 — cek ke pusat ujian.</div>
      </div>

      <div class="card">
        <h2>🕸️ Cara menghitung profil 6 skill</h2>
        <table class="tbl">
          <tr><td>🃏 Kosakata</td><td>Rata-rata kekuatan memori 300 kata: kata baru di SRS = 25%, naik linier sampai 100% saat interval review ≥ ${S.MASTER_DAYS} hari.</td></tr>
          <tr><td>🧩 Grammar</td><td>Poin grammar dari unit yang kuis grammarnya lulus (≥ 80%), dibobot jumlah poin.</td></tr>
          <tr><td>📖 Membaca · 🎧 Mendengar · 🗣️ Berbicara</td><td>Rata-rata status per unit (lulus = 100%, belum lulus = setengah skor terbaik).</td></tr>
          <tr><td>✍️ Menulis</td><td>Jumlah hanzi yang lulus kuis menulis ÷ ${App.data.charCount} karakter unik HSK 1.</td></tr>
        </table>
      </div>

      <div class="card">
        <h2>🔎 Sumber riset kurikulum</h2>
        <ul class="small">
          <li><a href="https://chill-chinese.com/blog/new-hsk/" target="_blank" rel="noopener">Chill Chinese — HSK 3.0 levels & word lists</a> (daftar 300 kata HSK 1 baru)</li>
          <li><a href="https://olachina.org/hsk-3-0-exam-december-2026" target="_blank" rel="noopener">OLA China — HSK 3.0 exam, 13 Dec 2026</a></li>
          <li><a href="https://www.thepurelanguage.com/Articles/Hsk3NewExamFormat" target="_blank" rel="noopener">The Pure Language — format ujian HSK 3.0</a></li>
          <li><a href="https://khanjischool.com/blog/chinese/new-hsk-30-2026-vocabulary-levels-exams-and-official-textbooks" target="_blank" rel="noopener">Khanji School — HSK 3.0 vs 2.0</a></li>
          <li><a href="https://en.wikipedia.org/wiki/Hanyu_Shuiping_Kaoshi" target="_blank" rel="noopener">Wikipedia — Hanyu Shuiping Kaoshi</a></li>
        </ul>
      </div>`;

    const estInput = u.$("#estMin", el), tbl = u.$("#estTbl", el);
    function est() {
      const m = Math.max(5, +estInput.value || 30);
      let acc = 0, date = u.dayKey();
      const rows = [{ name: "Fase 0", hours: 8 }, ...HSK.levels.slice(0, 6).map((l) => ({ name: `HSK ${l.level}`, hours: l.hours }))];
      tbl.innerHTML = `<tr><th>Jenjang</th><th>±Jam</th><th>Minggu</th><th>Perkiraan selesai</th></tr>` + rows.map((r) => {
        const days = Math.ceil((r.hours * 60) / m); acc += days; date = u.addDays(u.dayKey(), acc);
        return `<tr><td>${r.name}</td><td>${r.hours}</td><td>${Math.ceil(days / 7)}</td><td>${u.fmtDay(date, true).split(", ")[1]}</td></tr>`;
      }).join("");
    }
    estInput.oninput = est; est();
  }
};
