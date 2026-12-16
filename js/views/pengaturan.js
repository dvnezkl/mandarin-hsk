/* =========================================================
   Halaman: Pengaturan, backup, panduan
   ========================================================= */
App.views = App.views || {};
App.views.pengaturan = {
  render(el) {
    const u = App.u, S = App.store, set = S.state.settings;
    App.audio.reloadVoices();
    const voices = App.audio.voices;

    el.innerHTML = `
      <div class="page-head"><div><h1>Pengaturan & Panduan</h1><p>Atur target, suara, dan backup progres.</p></div></div>
      <div class="grid g2">
        <div class="card stack">
          <h2>Target</h2>
          <label class="field">Target belajar harian (menit)
            <input type="number" id="goal" min="5" max="240" step="5" value="${set.dailyGoal}"></label>
          <label class="field">Tanggal ujian HSK target (opsional — muncul hitung mundur di dashboard)
            <input type="date" id="exam" value="${set.examDate}"></label>
          <div class="callout info small">Ujian HSK 3.0 diadakan beberapa kali setahun di pusat ujian resmi (paper-based / internet-based). Cek jadwal & pendaftaran di situs resmi Chinese Testing International (chinesetest.cn) atau Confucius Institute terdekat.</div>
        </div>
        <div class="card stack">
          <h2>Suara & tampilan</h2>
          <label class="field">Suara Mandarin (${voices.length} suara browser + audio online)
            <select id="voice">${voices.map((v) => `<option value="${u.esc(v.voiceURI)}" ${v.voiceURI === set.voiceURI ? "selected" : ""}>${u.esc(v.name)} (${v.lang})</option>`).join("")}<option value="${App.audio.ONLINE}" ${App.audio.usingOnline() ? "selected" : ""}>Audio online (cadangan, butuh internet)</option></select></label>
          <label class="field">Kecepatan suara: <b id="rateV">${set.ttsRate}</b>
            <input type="range" id="rate" min="0.4" max="1.2" step="0.05" value="${set.ttsRate}"></label>
          <div><button class="btn" data-say="你好！我叫戴文，我是印尼人。很高兴认识你。">${u.ic("sound")} Tes suara</button></div>
          <label class="field">Tema
            <select id="theme"><option value="auto">Otomatis (ikut sistem)</option><option value="light">Terang</option><option value="dark">Gelap</option></select></label>
          ${!voices.length ? `<div class="callout small">${u.ic("info")} Browser ini tidak punya suara Mandarin, jadi aplikasi memakai <b>audio online</b> (butuh internet). Suara offline bisa ditambah lewat Windows: <b>Settings → Time & language → Speech → Add voices → Chinese (Simplified, China)</b>.</div>` : ""}
        </div>
      </div>

      <div class="grid g2" style="margin-top:16px">
        <div class="card stack">
          <h2>Backup progres</h2>
          <p class="small muted">Progres disimpan di browser ini (localStorage). Ekspor secara berkala, dan gunakan impor untuk pindah ke komputer/HP lain atau ke versi online.</p>
          <div class="row"><button class="btn primary" id="exp">${u.ic("download")} Ekspor JSON</button>
            <label class="btn">${u.ic("upload")} Impor JSON<input type="file" id="imp" accept="application/json,.json" hidden></label></div>
          <hr style="border:0;border-top:1px solid var(--line)">
          <div class="row"><button class="btn" id="reset" style="color:var(--bad);border-color:var(--bad)">${u.ic("trash")} Reset semua progres</button></div>
        </div>
        <div class="card">
          <h2>Cek kompatibilitas</h2>
          <table class="tbl">
            <tr><td>Suara Mandarin (TTS)</td><td>${App.audio.usingOnline() ? "audio online (cadangan)" : `${u.ic("check")} ${u.esc((voices.find((v) => v.voiceURI === set.voiceURI) || voices[0]).name)}`}</td></tr>
            <tr><td>Pengenalan suara (Berbicara)</td><td>${App.audio.canRecognize ? "didukung" : "gunakan Chrome / Edge"}</td></tr>
            <tr><td>Mikrofon (Tone Scope)</td><td>${navigator.mediaDevices?.getUserMedia ? "didukung" : ""}</td></tr>
            <tr><td>Menulis hanzi (Hanzi Writer)</td><td>butuh internet (CDN)</td></tr>
          </table>
          <p class="small muted" style="margin-top:8px">Rekomendasi: <b>Microsoft Edge</b> atau <b>Google Chrome</b> terbaru di desktop.</p>
        </div>
      </div>

      <div class="card" style="margin-top:16px">
        <h2>Panduan singkat sistem ini</h2>
        <div class="grid g3">
          <div><h3>1 · Alur</h3><p class="small">1 hari = 1 <b>misi</b> (41 misi = seluruh isi HSK 1, urut unit). Tiap misi: Masalah → Kosakata → Pola → Tantangan → Ucapkan. Tombol <b>Lanjutkan belajar</b> di dashboard selalu membawamu ke misi berikutnya. <b>Acuan</b> = referensi nada/pinyin/hanzi untuk dibuka kapan saja; <b>Tracker</b> = daftar kata & grammar yang sudah dipelajari.</p></div>
          <div><h3>2 · Konsistensi</h3><p class="small">Buka aplikasi tiap hari & selesaikan <b>Misi Hari Ini</b>. Hari dihitung aktif bila ≥ ${S.ACTIVE_MIN} menit. Jaga streak — target realistis lebih baik daripada target besar yang ditinggalkan.</p></div>
          <div><h3>3 · Review dulu</h3><p class="small">Selalu mulai dari <b>Review SRS</b>. Jangan menumpuk kartu jatuh tempo — 10 menit review harian lebih efektif dari 1 jam seminggu sekali.</p></div>
          <div><h3>4 · Ucapkan keras</h3><p class="small">Setiap kata & kalimat: dengar → tirukan keras-keras. Nada adalah bagian dari kata. Pakai Tone Scope bila ragu.</p></div>
          <div><h3>5 · Catat semua</h3><p class="small">Waktu di aplikasi tercatat otomatis. Belajar di luar (drama, lagu, tutor) catat di <a href="#/jurnal">Jurnal</a> agar radar & heatmap akurat.</p></div>
          <div><h3>6 · Evaluasi mingguan</h3><p class="small">Tiap Sabtu: lihat radar & keseimbangan skill. Skill terendah = fokus minggu depan. Ulangi kuis yang skornya rendah.</p></div>
        </div>
        <h3 style="margin-top:12px">Pintasan keyboard</h3>
        <p class="small"><kbd>1</kbd>–<kbd>4</kbd> pilih jawaban / nilai kartu · <kbd>Enter</kbd> lanjut · <kbd>Spasi</kbd> buka kartu SRS · <kbd>←</kbd> <kbd>→</kbd> navigasi Mode Belajar</p>
      </div>`;

    u.$("#theme", el).value = set.theme;
    const bind = (id, fn) => u.$(id, el).addEventListener("change", (e) => { fn(e.target.value); S.save(); });
    bind("#goal", (v) => { set.dailyGoal = u.clamp(+v || 30, 5, 240); App.refreshChrome(); });
    bind("#exam", (v) => { set.examDate = v; });
    bind("#voice", (v) => { set.voiceURI = v; });
    bind("#theme", (v) => { set.theme = v; App.applyTheme(); });
    u.$("#rate", el).oninput = (e) => { set.ttsRate = +e.target.value; u.$("#rateV", el).textContent = e.target.value; S.save(); };
    u.$("#exp", el).onclick = () => u.download(`mandarin-hsk-backup-${u.dayKey()}.json`, S.exportJSON());
    u.$("#imp", el).onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { S.importJSON(await f.text()); u.toast("Progres berhasil diimpor"); App.applyTheme(); App.go("#/"); }
      catch (err) { u.toast("Gagal impor: " + err.message, 3500); }
    };
    u.$("#reset", el).onclick = () => {
      if (confirm("Hapus SEMUA progres (SRS, streak, jurnal)? Tindakan ini tidak bisa dibatalkan. Ekspor backup dulu jika perlu.")) { S.reset(); u.toast("Progres direset"); App.go("#/"); }
    };
    if (!voices.length && window.speechSynthesis) setTimeout(() => { App.audio.reloadVoices(); if (App.audio.voices.length && el.isConnected) App.views.pengaturan.render(el); }, 800);
  }
};
