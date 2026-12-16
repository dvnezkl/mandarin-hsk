/* =========================================================
   Halaman: Kurikulum (peta jalan, unit, metode, estimasi)
   ========================================================= */
App.views = App.views || {};
App.views.kurikulum = {
  render(el) {
    const u = App.u, S = App.store, st = S.state;
    const h1done = App.data.missions.every((m) => S.missionDone(m.id));
    const steps = HSK.levels.map((lv, i) => ({ label: lv.level, name: `HSK ${lv.level}`, sub: `${lv.cumWords.toLocaleString("id")} kata`,
      state: i === 0 ? (h1done ? "done" : "active") : i === 1 && h1done ? "active" : "" }));
    const curLevel = h1done ? 2 : 1;

    el.innerHTML = `
      <div class="page-head"><div><h1>Kurikulum HSK 3.0</h1>
        <p>Dari nol sampai HSK 6 — disusun mengikuti silabus HSK 3.0 resmi (berlaku untuk ujian sejak 13 Desember 2026).</p></div></div>

      <div class="card"><div class="roadmap" tabindex="0" role="region" aria-label="Peta level HSK (bisa digulir)">${steps.map((s) => `<div class="rm-step ${s.state}"><div class="rm-dot">${s.state === "done" ? "✓" : s.label}</div><b>${s.name}</b><small>${s.sub}</small></div>`).join("")}</div></div>

      <div class="card">
        <div class="card-title"><h2>Cara belajar: 1 hari = 1 misi</h2><span class="pill">±20–30 mnt/hari</span></div>
        <p class="muted">Isi tetap mengikuti silabus resmi HSK 3.0 Level 1 (300 kata, ${App.data.grammarCount} poin grammar, 15 unit). Bedanya, setiap hari kamu tidak disuruh menghafal daftar kata —
          kamu diberi <b>satu masalah nyata</b> (mis. “buka video call pertama dengan tim Tiongkok”) dan kosakata + grammar yang dibutuhkan untuk memecahkannya.</p>
        <div class="flow">
          <div class="flow-step" style="border-top:4px solid var(--s-reading)"><b>1 · Masalah</b><small>Situasi kerja/sehari-hari dan target yang harus tercapai hari itu.</small></div><div class="flow-arrow">→</div>
          <div class="flow-step" style="border-top:4px solid var(--s-vocab)"><b>2 · Kosakata</b><small>3–12 kata HSK 1, masing-masing dengan arti Indonesia & contoh kalimat.</small></div><div class="flow-arrow">→</div>
          <div class="flow-step" style="border-top:4px solid var(--s-grammar)"><b>3 · Pola</b><small>1–3 pola grammar dalam bentuk rumus.</small></div><div class="flow-arrow">→</div>
          <div class="flow-step" style="border-top:4px solid var(--s-writing)"><b>4 · Tantangan</b><small>Susun kalimat & tanggapi lawan bicara (≥ 80% = misi selesai).</small></div><div class="flow-arrow">→</div>
          <div class="flow-step" style="border-top:4px solid var(--s-speaking)"><b>5 · Ucapkan</b><small>Shadowing kalimat yang baru kamu susun.</small></div>
        </div>
        <p class="small muted" style="margin-top:10px">Lupa nada, pinyin, atau urutan goresan? Buka <a href="#/lab">Acuan</a> kapan saja — itu halaman referensi, bukan pelajaran yang harus diselesaikan.
          Lihat apa saja yang sudah kamu pelajari di <a href="#/progres">Tracker</a>.</p>
      </div>

      <div class="card">
        <div class="card-title"><h2>HSK 1 — 15 Unit · 300 kata · ${App.data.grammarCount} poin grammar</h2><span class="pill">±13–15 minggu @30 mnt/hari</span></div>
        <p class="muted">Setiap unit dipecah menjadi 2–3 <b>misi</b>. Menyelesaikan semua misi sebuah unit otomatis meluluskan skill Kosakata & Grammar unit itu; Membaca, Mendengar, Berbicara & Menulis dilatih di halaman unit. Warna bar = skill yang sudah lulus:
          ${HSK.skills.map((s) => `<span class="pill"><i style="width:8px;height:8px;border-radius:2px;background:var(--s-${s.id});display:inline-block"></i>${s.name}</span>`).join(" ")}</p>
        <div class="unit-grid">${App.data.units.map((x) => {
          const pr = S.unitProgress(x.id), n = pr.filter(Boolean).length, ms = App.data.missionsOfUnit[x.id] || [];
          return `<div class="unit-card"><a href="#/unit/${x.id}" style="color:inherit;text-decoration:none">
            <div class="u-top"><span class="u-icon">${x.icon}</span><div><div class="u-no">Unit ${x.no} · ${x.words.length} kata · ${x.grammar.length} grammar ${n === 6 ? "· <span style='color:var(--good)'>✓</span>" : ""}</div><div class="u-title">${u.esc(x.title)}</div></div></div></a>
            <div class="u-missions">${ms.map((m) => `<a href="#/misi/${m.id}" class="${S.missionDone(m.id) ? "done" : ""}" title="${u.esc(m.can)}">${S.missionDone(m.id) ? "✓" : m.icon} ${u.esc(m.title)}</a>`).join("")}</div>
            <div class="skill-dots">${HSK.skills.map((s, i) => `<i style="${pr[i] ? `background:var(--s-${s.id})` : ""}" title="${s.name}${pr[i] ? " ✓" : ""}"></i>`).join("")}</div></div>`;
        }).join("")}</div>
      </div>

      <div class="card">
        <h2>Metode: Siklus Belajar Harian</h2>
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
          <h2>Template 30 menit/hari</h2>
          <table class="tbl"><tr><th>Menit</th><th>Kegiatan</th><th>Skill</th></tr>
            <tr><td>0–8</td><td>Review kartu SRS jatuh tempo</td><td></td></tr>
            <tr><td>8–12</td><td>Misi: baca masalah, siapkan kosakata (arti + contoh)</td><td></td></tr>
            <tr><td>12–18</td><td>Misi: pahami pola grammar</td><td></td></tr>
            <tr><td>18–27</td><td>Misi: tantangan + ucapkan kalimatnya</td><td></td></tr>
            <tr><td>27–30</td><td>Tulis 3–5 hanzi baru</td><td>${u.ic("pen")}</td></tr></table>
          <h3 style="margin-top:14px">Ritme mingguan</h3>
          <table class="tbl"><tr><td><b>Sen–Jum</b></td><td>1 misi per hari (41 misi ≈ 8–9 minggu).</td></tr>
            <tr><td><b>Sabtu</b></td><td>Latihan skill unit yang sedang aktif: Membaca, Mendengar, Menulis hanzi; review SRS ekstra.</td></tr>
            <tr><td><b>Minggu</b></td><td>Imersi santai: lagu/kartun/drama Mandarin dengan subtitle → catat di <a href="#/jurnal">Jurnal</a>.</td></tr></table>
        </div>
        <div class="card">
          <h2>Estimator Waktu</h2>
          <p class="muted small">Perkiraan kasar berdasarkan jam belajar tipikal per jenjang. Ubah menit per hari untuk melihat dampaknya.</p>
          <label class="field" style="max-width:220px">Menit belajar per hari
            <input type="number" id="estMin" min="5" max="300" step="5" value="${st.settings.dailyGoal}"></label>
          <div class="tbl-wrap" tabindex="0" role="region" aria-label="Tabel (bisa digulir)" style="margin-top:10px"><table class="tbl" id="estTbl"></table></div>
        </div>
      </div>

      <div class="card" style="margin-top:16px">
        <h2>Jenjang HSK 3.0 (resmi)</h2>
        <div class="tbl-wrap" tabindex="0" role="region" aria-label="Tabel (bisa digulir)"><table class="tbl"><tr><th>Level</th><th>Kata kumulatif</th><th>Kata baru</th><th>Format ujian</th><th>Kemampuan</th></tr>
          ${HSK.levels.map((lv) => `<tr class="${lv.level === curLevel ? "current" : ""}"><td><b>HSK ${lv.level}</b></td><td>${lv.cumWords.toLocaleString("id")}</td><td>+${lv.newWords.toLocaleString("id")}</td><td class="small">${lv.exam}</td><td class="small">${lv.can}</td></tr>`).join("")}
        </table></div>
        <div class="callout info" style="margin-top:12px"><b>Catatan penting:</b> Daftar 300 kata HSK 1 di aplikasi ini mengikuti silabus HSK 3.0 (Nov 2025) — <i>bukan</i> daftar lama HSK 2.0 (150 kata) atau draf 2021 (500 kata). Tes lisan baru wajib mulai HSK 3. Detail format (jumlah soal, nilai lulus) belum dipublikasikan lengkap per Des 2026 — cek ke pusat ujian.</div>
      </div>

      <div class="card">
        <h2>Cara menghitung profil 6 skill</h2>
        <table class="tbl">
          <tr><td>Kosakata</td><td>Rata-rata kekuatan memori 300 kata: kata baru di SRS = 25%, naik linier sampai 100% saat interval review ≥ ${S.MASTER_DAYS} hari.</td></tr>
          <tr><td>Grammar</td><td>Poin grammar yang dikuasai (misinya selesai atau kuis grammar unit lulus) ÷ ${App.data.grammarCount}; yang baru dicoba dihitung setengah skor terbaik.</td></tr>
          <tr><td>Membaca · Mendengar · Berbicara</td><td>Rata-rata status per unit (lulus = 100%, belum lulus = setengah skor terbaik).</td></tr>
          <tr><td>${u.ic("pen")} Menulis</td><td>Jumlah hanzi yang lulus kuis menulis ÷ ${App.data.charCount} karakter unik HSK 1.</td></tr>
        </table>
      </div>

      <div class="card">
        <h2>Sumber riset kurikulum</h2>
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
      const rows = HSK.levels.slice(0, 6).map((l) => ({ name: `HSK ${l.level}`, hours: l.hours }));
      tbl.innerHTML = `<tr><th>Jenjang</th><th>±Jam</th><th>Minggu</th><th>Perkiraan selesai</th></tr>` + rows.map((r) => {
        const days = Math.ceil((r.hours * 60) / m); acc += days; date = u.addDays(u.dayKey(), acc);
        return `<tr><td>${r.name}</td><td>${r.hours}</td><td>${Math.ceil(days / 7)}</td><td>${u.fmtDay(date, true).split(", ")[1]}</td></tr>`;
      }).join("");
    }
    estInput.oninput = est; est();
  }
};
