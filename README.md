# 学中文 · Belajar Mandarin HSK

Aplikasi web untuk belajar bahasa Mandarin **dari nol sampai HSK**, dengan panduan dalam **Bahasa Indonesia**.
Kurikulumnya mengikuti **silabus HSK 3.0** (dirilis November 2025; ujian reguler pertama 13 Desember 2026).
Aplikasi ini dibuat untuk pelajar visual dan berlatar engineering: grammar ditulis sebagai rumus, progres diukur dengan grafik, dan latihannya interaktif.

> Tidak perlu instalasi, build, atau akun. Semua progres tersimpan di browser kamu.
>
> 🌐 **Versi online:** https://zhcn-dvnezkl.vercel.app (hosting Vercel; deploy otomatis setiap ada merge ke `main`).
> Domain lama https://mandarin-hsk-umber.vercel.app tetap aktif. Progres tersimpan per domain (localStorage), jadi untuk pindah domain gunakan **Pengaturan → Ekspor JSON** di domain lama lalu **Impor JSON** di domain baru.
>
> 🔊 Bila browser tidak punya suara Mandarin (mis. BrowserOS, Firefox, Windows tanpa paket suara), aplikasi otomatis memutar **audio online** lewat fungsi Vercel `api/tts.js`. Fitur ini butuh internet dan tidak jalan saat aplikasi dibuka dengan `start.bat` (server lokal), kecuali Google TTS bisa diakses langsung.

---

## 🚀 Cara menjalankan

**Opsi A, disarankan:** klik dua kali `start.bat`. Browser akan terbuka di `http://localhost:5173`. File ini butuh Python, yang sudah terpasang di PC ini.

**Opsi B:** jalankan perintah ini di folder ini:

```powershell
python -m http.server 5173
```

Lalu buka <http://localhost:5173>.

**Opsi C (pengembang, butuh Node 20+):** `npm run serve` menjalankan server statis tanpa dependensi di <http://127.0.0.1:5173>.

**Opsi D:** buka `index.html` langsung. Hampir semua fitur jalan, tetapi mikrofon (Berbicara & Tone Scope) paling andal lewat `localhost`.

**Browser terbaik: Microsoft Edge** (suara Mandarin natural "Xiaoxiao" + pengenalan suara) atau Google Chrome.
Jika suara tidak keluar, buka *Windows Settings → Time & language → Speech → Add voices → Chinese (Simplified, China)*.

---

## 🧭 Arsitektur sistem (sederhana)

```mermaid
flowchart LR
  subgraph DATA["📦 Data (js/data)"]
    CUR[curriculum.js<br/>jenjang · acuan pinyin · radikal]
    H1[hsk1-a.js + hsk1-b.js<br/>15 unit · 300 kata · 62 grammar · dialog]
    MI[missions.js<br/>41 misi harian berbasis masalah]
    HZ[hanzi.js<br/>248 karakter: komponen · jenis · cerita · logika kata]
    QA[grammar-qa.js<br/>39 pola tanya → jawab]
  end
  subgraph CORE["⚙️ Inti (js/core)"]
    ST[store.js<br/>state · SRS SM-2 · pelacak waktu · metrik]
    AU[audio.js<br/>TTS · speech recognition · pitch]
    QZ[quiz.js<br/>mesin kuis]
    CH[charts.js<br/>radar · heatmap · bar · garis]
    BH[hanzi.js<br/>bedah hanzi · struktur kalimat · deteksi pola]
  end
  subgraph VIEWS["🖥️ Halaman (js/views)"]
    D[Hari Ini] --- M[Misi] --- T[Tracker] --- U[Unit: 6 skill]
    R[Review SRS] --- L[Acuan] --- K[Kurikulum] --- J[Jurnal] --- P[Pengaturan]
  end
  DATA --> CORE --> VIEWS
  ST <--> LS[(localStorage<br/>+ ekspor JSON)]
```

| Lapisan | Isi | Catatan |
|---|---|---|
| **Data** | File JS statis berisi kurikulum | Untuk menambah HSK 2, cukup tambahkan file data dengan format yang sama |
| **Inti** | State, SRS, audio, kuis, grafik | Vanilla JS, tanpa framework atau library (kecuali Hanzi Writer via CDN) |
| **Halaman** | 9 halaman, router berbasis hash | `#/misi/m05/pola`, `#/progres/kata`, `#/unit/h1u03/grammar`, `#/lab/scope`, dst. |
| **Penyimpanan** | `localStorage` | Backup dan pindah perangkat lewat *Pengaturan → Ekspor/Impor JSON* |
| **Tampilan** | `css/tokens.css` + `css/style.css` | Semua warna, ukuran huruf, jarak dan radius adalah token; komponen tidak memakai nilai mentah |

### Aturan desain sistem

- **Skema data versi.** `store.js` punya `SCHEMA_VERSION` dan `MIGRATIONS`.
  - Setiap perubahan bentuk data: naikkan versinya dan tambahkan satu langkah migrasi.
  - `normalize()` memperbaiki tipe yang rusak (impor lama, edit manual) supaya aplikasi tidak crash.
- **Data tidak pernah ditimpa diam-diam.**
  - JSON yang tidak terbaca disalin ke `hsk-tracker-v1.rusak-<waktu>` sebelum aplikasi mulai dari nol.
  - Gagal simpan (penyimpanan penuh) memunculkan peringatan.
  - Dua tab terbuka disinkronkan lewat event `storage`.
- **Listener per halaman.**
  - Listener global di halaman memakai `{ signal: App.viewSignal }`; router membatalkannya saat pindah halaman.
  - Pop-up ditutup otomatis saat pindah halaman.
- **Ikon.** Pakai `App.u.ic("nama")` (sprite SVG di `index.html`), bukan emoji. Tombol yang isinya hanya ikon wajib punya `aria-label`.
- **Cache-busting otomatis.** `?v=` di `index.html` adalah hash isi file. Setelah mengubah JS/CSS, jalankan `npm run build:version`; CI menolak hash yang usang.

---

## 🛠️ Pengembangan & pipeline (CI/CD)

```powershell
npm ci                               # sekali, memasang alat dev (ESLint, Stylelint, Playwright, axe)
npx playwright install chromium      # sekali, browser untuk tes
npm run ci                           # lint + validator data + tes E2E, sama seperti di GitHub
```

| Perintah | Isi |
|---|---|
| `npm run lint` | ESLint (bug JS: variabel tak terdefinisi, dsb.) + Stylelint (CSS) |
| `npm run validate` | `tools/validate/vmis.js` (urutan kata/grammar misi) dan `vhz.js` (hanzi, CC-CEDICT, silabus 70 poin) |
| `npm run build:version` | Isi ulang `?v=` di `index.html` dengan hash isi file |
| `npm run test:e2e` | Playwright: semua rute termuat tanpa error konsol, tes ketahanan data, axe WCAG 2.2 AA (terang & gelap, desktop & ponsel) |

**Alur rilis:**

```mermaid
flowchart LR
  B[branch fitur] --> PR[Pull request]
  PR --> CI{GitHub Actions<br/>lint · validator · hash aset<br/>Playwright + axe · Lighthouse}
  PR --> PV[Vercel preview<br/>URL per PR]
  CI -- hijau + review --> M[merge ke main]
  M --> PROD[Vercel produksi]
```

1. **Jangan push langsung ke `main`.** `main` otomatis ter-deploy ke produksi.
2. Kerjakan di branch, lalu buka pull request.
3. Vercel membuat **preview deploy** untuk setiap PR (URL muncul di PR).
4. GitHub Actions (`.github/workflows/ci.yml`) menjalankan tiga job: `check`, `e2e` dan `lighthouse`. Lighthouse gagal bila skor aksesibilitas < 0,95.
5. Merge setelah CI hijau. Vercel lalu men-deploy `main` ke produksi.

Disarankan: aktifkan *branch protection* di GitHub (Settings → Branches → `main` → wajib PR + status check `CI`).

Audit UI/UX dan desain sistem yang menjadi dasar aturan di atas: [`docs/audit-ui-sistem.md`](docs/audit-ui-sistem.md).

---

## 📚 Kurikulum

### Jenjang HSK 3.0

| Level | Kata kumulatif | Kata baru | Ujian | Status di aplikasi |
|---|---|---|---|---|
| **Acuan** | – | – | – | ✅ Referensi pinyin, nada, perubahan nada, dasar hanzi (dibuka kapan saja) |
| **HSK 1** | 300 | +300 | Tertulis ±40 mnt, tanpa tes lisan | ✅ 15 unit · 41 misi harian |
| HSK 2 | 500 | +200 | Tertulis ±60 mnt | 🔜 berikutnya |
| HSK 3 | 1.000 | +500 | Tertulis + **lisan wajib** | 🔜 |
| HSK 4 | 2.000 | +1.000 | Tertulis + lisan | 🔜 |
| HSK 5 | 3.600 | +1.600 | Tertulis + lisan | 🔜 |
| HSK 6 | 5.400 | +1.800 | Tertulis + lisan | 🔜 |
| HSK 7–9 | 11.000 | +5.600 | Ujian gabungan | – |

> ⚠️ Daftar HSK 1 di sini adalah **300 kata versi HSK 3.0 resmi**. Ini bukan daftar lama HSK 2.0 (150 kata) dan bukan draf 2021 (500 kata). Jumlah soal dan nilai lulus format baru belum dipublikasikan lengkap per Desember 2026. Cek ke pusat ujian.

### 🎯 Misi harian: 1 hari = 1 masalah

Isi HSK 1 (300 kata, 62 poin grammar yang dicocokkan dengan daftar grammar resmi, urutan 15 unit) **tidak diubah**. Yang diubah adalah cara penyajiannya:
setiap unit dipecah menjadi 2–3 misi, dan setiap misi adalah satu masalah nyata yang harus dipecahkan.
Ceritanya: kamu Devin (nama Mandarin 戴文 Dài Wén), insinyur Indonesia yang mulai bekerja dengan tim dari Tiongkok.

| Langkah | Isi |
|---|---|
| 🎯 Masalah | Situasi + target hari itu + daftar “misi selesai bila kamu bisa…” |
| 🧰 Kosakata | Kata HSK yang dibutuhkan, dengan arti Indonesia, urutan goresan, dan kalimat contoh pemakaiannya |
| 🧩 Pola | Rumus pola, **❓ cara bertanya → ✅ cara menjawab**, struktur kalimat berwarna per jenis kata, kata yang dipakai, kalimat tantangan yang menerapkan pola itu, dan kesalahan umum |
| 🏁 Tantangan | Susun kalimat (kepingan kata ada bantuan pinyin & arti) dan tanggapi lawan bicara. Lulus ≥ 80% = misi selesai |
| 🗣️ Ucapkan | Shadowing kalimat-kalimat yang baru disusun |

Validasi data: setiap kata HSK 1 muncul tepat di satu misi, semua 62 grammar terpakai, dan setiap kalimat tantangan hanya memakai kata yang sudah dipelajari sampai misi itu.
Halaman **📈 Tracker** menampilkan status setiap kata (belum / dipelajari / dikuasai, jadwal review), rumus katanya, contoh pemakaiannya, dan status setiap poin grammar,
termasuk pola tanya–jawab dan berapa kalimat misi yang sudah menerapkan pola itu.

### 🈶 Karakter: ala HanziCraft (baca & tulis)

Halaman `#/karakter` menampilkan 248 karakter HSK 1 dari empat sisi, terinspirasi [HanziCraft](https://hanzicraft.com):
frekuensi (peringkat Jun Da), komponen yang paling sering berulang, seri bunyi (karakter dengan komponen bunyi yang sama,
misalnya 马 → 吗 妈, 令 → 冷 零), dan karakter yang mirip bentuk. Panel bedah hanzi juga menampilkan radikal, frekuensi,
seri bunyi, dan karakter mirip.

### 🧬 Bedah hanzi: dari sumber data

Setiap karakter HSK 1 (248) menampilkan definisi Unihan, struktur, jenis, komponen makna/bunyi, dan petunjuk asal-usul dari Make Me a Hanzi
(dikutip apa adanya), arti kata dari CC-CEDICT, serta kata HSK 1 lain yang memakai karakter itu. Contoh: `学 belajar + 生 hidup → 学生 pelajar`.
Muncul di modal ✍️ (urutan goresan), kartu kosakata misi, Mode Belajar, Review, dan Tracker.

### HSK 1: 15 unit tematik

| # | Unit | Kata | Contoh grammar |
|---|---|---|---|
| 1 | 👋 Halo! Salam & Kata Ganti | 26 | 是 · 吗 · 不 · 们 |
| 2 | 🪪 Nama, Negara & Kenalan | 23 | 叫 · kata tanya · 呢 · 也/都 |
| 3 | 🔢 Angka, Umur & Kata Satuan | 21 | sistem angka · Num+MW+N · 两/二 · 几/多少 |
| 4 | 👨‍👩‍👧 Keluarga | 22 | 有/没有 · 的 · 和 · 几口人 |
| 5 | 📅 Waktu & Tanggal | 21 | tanggal besar→kecil · 星期 · jam · posisi waktu |
| 6 | ⏰ Rutinitas Harian | 19 | S+很+Adj · urutan rutinitas · 再 |
| 7 | 🥟 Makanan & Minuman | 25 | 想/要 · 吧 · 好+V |
| 8 | 🛒 Belanja & Uang | 23 | 这/那+MW · 多少钱 · 太…了 · 一些/有的 |
| 9 | 📍 Tempat & Posisi | 23 | 在 · kata posisi · 在+tempat+V |
| 10 | 🏫 Sekolah & Belajar | 23 | kata kerja-objek · 问 · Adj+的+N |
| 11 | 🚕 Transportasi & Bepergian | 16 | 去/来/回 · 坐…去 · 怎么 · 了 · 一下 |
| 12 | 🎬 Hobi & Hiburan | 20 | 喜欢 · 看/看见 · 真/非常 |
| 13 | 📱 Telepon & Kemampuan | 12 | 会/能/可以 · 给 · 正在 |
| 14 | 🌦️ Cuaca & Kesehatan | 14 | 有点儿/一点儿 · 怎么样 · 了 (perubahan) |
| 15 | 🏠 Rumah, Pakaian & Kerja | 12 | A-不-A · 不要 · 还 · 对 |

Setiap unit punya **6 skill** yang dilacak terpisah:

| Skill | Latihan | Syarat lulus |
|---|---|---|
| 🃏 Kosakata | Mode Belajar (kartu + audio) → masuk SRS → kuis | ≥ 80% |
| 🧩 Grammar | Pola dalam bentuk rumus berwarna, contoh, kesalahan umum → kuis + susun kalimat | ≥ 80% |
| 📖 Membaca | Dialog dengan toggle pinyin/terjemahan → kuis pemahaman | ≥ 66% |
| 🎧 Mendengar | 6 kata + 4 kalimat dari audio | ≥ 80% |
| 🗣️ Berbicara | Shadowing + pengenalan suara (skor kemiripan) | 5 item ≥ 70 |
| ✍️ Menulis | Animasi urutan goresan + kuis menulis (Hanzi Writer) | 6 karakter |

---

## 🔁 Sistem konsistensi harian

1. **Misi Hari Ini** di dashboard: review SRS, langkah kurikulum berikutnya, kuis nada, shadowing 5 kalimat, dan target menit.
2. **Pelacak waktu otomatis**: waktu dihitung per skill saat kamu aktif di halaman belajar. Penghitung berhenti setelah 90 detik tanpa aktivitas.
3. **Streak 🔥** dan **heatmap**: satu hari dihitung aktif jika kamu belajar ≥ 5 menit.
4. **Jurnal**: catat belajar di luar aplikasi (drama, lagu, tutor) dan tulis refleksi harian. Data bisa diekspor ke CSV.
5. **Radar 6 skill**: menunjukkan skill yang tertinggal, jadi kamu tahu apa yang perlu difokuskan minggu depan.

**Template 30 menit:** 8′ review SRS → 8′ materi baru → 6′ membaca/mendengar → 5′ shadowing + nada → 3′ menulis hanzi.

---

## ➕ Menambah konten (mis. HSK 2)

Buat `js/data/hsk2.js` dengan format yang sama seperti `hsk1-a.js`:

```js
HSK.units.push({
  id: "h2u01", level: 2, no: 1, icon: "🧭", title: "…", goal: "…",
  words:   [["汉字", "hàn zì", "arti Indonesia", "n"]],            // pinyin: spasi per suku kata
  grammar: [{ id, title, formula: "S + 比 + N + Adj", explain,
              examples: [["我 比 他 高 。", "Wǒ bǐ tā gāo.", "Saya lebih tinggi dari dia."]],
              mistakes: [["salah", "benar", "alasan"]],
              quiz:     [["soal ___", ["BENAR", "salah", "salah"], "penjelasan"]] }],
  dialogue: { title, lines: [["A", "汉字", "pinyin", "arti"]], questions: [["soal", ["BENAR", "salah", "salah"]]] }
});
```

Lalu tambahkan `<script src="js/data/hsk2.js?v=0"></script>` di `index.html` dan jalankan `npm run build:version` untuk mengisi hash-nya.

---

## 📚 Sumber & status verifikasi

Tidak ada buku cetak yang dipakai. Pemeriksaan terakhir: 16 Des 2026.

| Bagian | Sumber | Status |
|---|---|---|
| Daftar 300 kata HSK 1 | [Chill Chinese: New HSK 1](https://chill-chinese.com/blog/new-hsk-1/) | ✅ Dicocokkan dengan [HanziCraft HSK 1](https://hanzicraft.com/lists/hsk-1-vocabulary) (silabus HSK 3.0 revisi 2025, data `mteh`): 300/300 sama |
| Pinyin kata | [CC-CEDICT](https://cc-cedict.org/) (CC BY-SA 4.0) | ✅ 290/300 sama persis; 6 sengaja ditulis dengan perubahan nada 一/不 (yí, bú), 4 nada netral diselaraskan ke CC-CEDICT |
| Arti kata (Inggris) | CC-CEDICT, ditampilkan di aplikasi (📖) | ✅ Bersumber |
| Arti kata & karakter (Indonesia) | Terjemahan AI dari CC-CEDICT / Unihan | Diperiksa manual terhadap sumber; tetap terjemahan |
| Struktur, jenis, petunjuk asal-usul 248 karakter | [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) `dictionary.txt` (dari Unihan & CJKlib) | ✅ Dikutip apa adanya (Inggris) + terjemahan AI. Petunjuknya alat bantu ingat, bukan kajian sejarah aksara |
| Cerita & "logika kata" buatan AI | — | ❌ Dihapus |
| Daftar grammar HSK 1 | 《中文水平考试 HSK 考试大纲》 (中外语言交流合作中心, 2025-11 terbit, 2026-07 berlaku), 语法大纲 · HSK（一级）语法, hlm. 308–310 | ✅ 70 poin resmi dikutip apa adanya di `js/data/syllabus.js`. 65 punya pola di aplikasi, 1 lewat contoh, 4 konsep dasar, 0 belum. 7 poin baru ditambahkan (喂/kalimat tanpa subjek, 第, 杯, kalimat keberadaan, 去 + tempat + V, 和/对 kata depan, kalimat majemuk) |
| Poin aplikasi di luar daftar HSK 1 | Silabus yang sama | ⚠️ 3 ditandai: 好 + V (kosakata), 看见/听见 (pola hasil baru di HSK 2, hlm. 312), 给 sebagai kata depan (HSK 2, hlm. 311) |
| Penjelasan, rumus, contoh, kesalahan umum tiap pola | Ditulis AI | Silabus hanya berisi daftar, tanpa penjelasan. Setiap pola menampilkan nomor poin resmi yang dirujuk |
| Misi, cerita, kalimat tantangan | Ditulis AI, divalidasi otomatis (kata yang dipakai) | Bukan materi resmi |
| Frekuensi karakter (halaman 🈶 Karakter) | Daftar *Modern Chinese* [Jun Da (笪骏)](https://lingua.mtsu.edu/chinese-computing/statistics/char/list.php?Which=MO), data 2004 | ✅ 248/248 karakter ditemukan, peringkat disimpan di `js/data/hzextra.js` |
| Radikal, komponen bunyi | Make Me a Hanzi | ✅ Dikutip dari dataset |
| Komponen produktif, seri bunyi, mirip bentuk | Dihitung dari dekomposisi Make Me a Hanzi | Hasil hitungan (aturan tertulis di kepala `hzextra.js`); dekomposisi bertanda “？” dilewati |
| Urutan goresan | [Hanzi Writer](https://hanziwriter.org) (MIT), data Make Me a Hanzi | Dataset terbuka |
| Suara | TTS browser / Google Translate TTS | Suara mesin |

Data sumber tersimpan di `js/data/sources.js` (dibangkitkan otomatis dari berkas unduhan).

## 🔎 Sumber riset

- [Chill Chinese: HSK 3.0 levels & word lists](https://chill-chinese.com/blog/new-hsk/) (daftar 300 kata HSK 1 baru; arti dari CC-CEDICT, lalu diterjemahkan ke Bahasa Indonesia)
- [OLA China: HSK 3.0 exam, 13 Dec 2026](https://olachina.org/hsk-3-0-exam-december-2026)
- [The Pure Language: format ujian HSK 3.0](https://www.thepurelanguage.com/Articles/Hsk3NewExamFormat)
- [Khanji School: HSK 3.0 vs 2.0](https://khanjischool.com/blog/chinese/new-hsk-30-2026-vocabulary-levels-exams-and-official-textbooks)
- Animasi goresan: [Hanzi Writer](https://hanziwriter.org) (MIT), data dari Make Me a Hanzi.

加油！💪 *Jiāyóu!*
