# Audit UI/UX & desain sistem — 16 Des 2026

Lingkup: seluruh aplikasi statis (`index.html`, `css/style.css`, `js/core/*`, `js/views/*`, `js/app.js`, `api/tts.js`).
Isi pelajaran (`js/data/*`) **tidak** diaudit dan tidak diubah: data itu bersumber (CC-CEDICT, Make Me a Hanzi/Unihan, silabus HSK 2025).

## Alat & metode

| Alat | Dipakai untuk | Hasil awal |
|---|---|---|
| [unslop-anything](https://github.com/erkamyaman/unslop-anything) v4.0.0 (MIT), `detect.js --platform web` | pola UI yang "terlihat buatan AI" | **204 temuan** (5 noticeable, 199 minor) |
| axe-core 4.11 via Playwright, WCAG 2.2 AA, 10 rute × terang/gelap | aksesibilitas | **1.157** node gagal kontras (terang), 1.049 (gelap), 2 `select` tanpa nama, 2 target sentuh terlalu kecil |
| Playwright, 10 rute | error konsol / error halaman | 0 |
| Baca kode manual | risiko bug di desain sistem | lihat bagian B |

Screenshot "sebelum" (desktop & ponsel, terang & gelap) ada di PR.

## A. UI/UX — temuan

Diurutkan dari yang paling menghambat tugas utama (belajar misi harian, mengulang kartu SRS).

1. **Fokus keyboard tidak terlihat.** `outline: none` di `.main` dan tidak ada gaya `:focus-visible` sama sekali. Pengguna keyboard tidak tahu posisi fokus. *(unslop: focus-removed)*
2. **Kontras teks gagal WCAG AA di hampir semua halaman.**
   - `--text-3` `#8d887f` di atas `#f6f5f2` hanya ±3,2:1.
   - Warna nada `--t1`–`--t4` dan warna skill dipakai sebagai warna teks kecil (pinyin, label struktur) pada ±3:1.
   - Teks putih di atas oranye/hijau (`.nw-b`, `.qa-tag`, `.btn.good`) juga di bawah 4,5:1.
3. **Elemen yang bisa diklik tapi tidak bisa difokus.** Kartu kata `.word`, `.flash-card` dan `.stroke-box` adalah `<div data-say>`, jadi tidak bisa dijangkau dengan Tab dan tidak dibacakan sebagai tombol.
4. **Navigasi ponsel sempit.** 8 item dalam 390 px (±48 px per item), sehingga label "Pengaturan" dan "Kurikulum" terpotong.
5. **Sidebar desktop terputus.** `height: 100vh` pada flex child membuat latar sidebar berhenti di tinggi layar pertama ketika halaman panjang.
6. **Emoji sebagai ikon: 280 emoji di kode UI.**
   - Ada di setiap judul kartu (✅ Rutinitas, 🕸️ Profil, 📊 Menit, 🗓️ Konsistensi), di navigasi, di label stat, dan di toast.
   - Pembaca layar membacanya ("rumah", "target"…), rendernya berbeda per OS, dan bersaing dengan hanzi yang justru harus jadi pusat perhatian. *(unslop: emoji-icon ×156)*
7. **Gradien & garis tepi tebal sebagai dekorasi.**
   - `.today-mission`, `.mis-problem` dan `.qa-box` memakai gradien merah muda.
   - `.callout`, `.mis-problem` dan `.syl` memakai garis kiri 3–5 px. *(unslop: edge-stripe)*
8. **Label huruf kapital berjarak** ("MISI 1 DARI 41 · HSK 1 · UNIT 1", header tabel, `.qa-tag`, `.hz-k`), yaitu pola "eyebrow" generik. *(unslop: tracked-caps-label)*
9. **Kartu bersarang & "card soup".** Lab: kartu di dalam kartu (`lab.js:72, :79`). Dasbor: 9 kartu bertepi + bayangan dengan bobot visual yang sama, sehingga tidak ada hierarki.
10. **Tidak ada skala desain.**
    - 11 nilai radius berbeda (4–20 px).
    - ±40 ukuran font ad-hoc (.58rem–4.6rem).
    - Jarak 2–34 px tanpa pola.
    - Warna hard-code di luar token (`#d29922`, `rgba(127,127,127,.07)`, `#d62828`).
11. **Gerak tanpa fallback** `prefers-reduced-motion` (`pulse`, `fadeIn`, kartu naik saat hover). *(unslop: reduced-motion, hover-scale, decorative-pulse)*
12. **Input hanya berlabel placeholder** di Jurnal dan Tracker; dua `<select>` tanpa nama aksesibel.

## B. Desain sistem — risiko bug

| # | Risiko | Lokasi | Dampak |
|---|---|---|---|
| B1 | **JSON rusak = progres hilang diam-diam.** `catch` mengganti state dengan `fresh()`, lalu save berikutnya menimpa data lama. | `store.js` | Kehilangan seluruh progres tanpa peringatan |
| B2 | **Skema localStorage tanpa migrasi.** `version: 1` ditulis tapi tidak pernah dibaca. `Object.assign` dangkal, tanpa cek tipe: impor file dengan `srs: null` atau `log: {}` membuat aplikasi crash di setiap halaman. | `store.js` | Crash permanen setelah impor/edit manual |
| B3 | **Dua tab saling menimpa.** Tidak mendengarkan event `storage`; tab lama menyimpan state basi di atas progres tab baru. | `store.js` | Progres hilang |
| B4 | **Penyimpanan penuh (quota) hanya `console.warn`.** Pengguna mengira progres tersimpan. | `store.js` | Kehilangan data diam-diam |
| B5 | **Simpan berkala bergantung pada jam:** `Date.now() % 10000 < 1000` di dalam `setInterval` 1 detik. Jika interval tergeser (tab throttled), simpan bisa terlewat lama. | `store.js` | Waktu belajar hilang saat crash |
| B6 | **Listener `keydown` bocor antar halaman.** Listener baru dilepas saat tombol berikutnya ditekan setelah halaman berganti. Halaman lama tetap memegang closure ke DOM yang sudah dibuang. | `quiz.js`, `review.js`, `unit.js` | Kebocoran memori; tombol bisa memicu aksi halaman lama |
| B7 | **MutationObserver memproses mutasinya sendiri.** `processScope` menyisipkan node ke `#view` yang diamati; penjaganya hanya selector `.nw*`. Perubahan markup kecil bisa jadi loop tak berujung. | `hanzi.js` | CPU 100%, tab hang |
| B8 | **Cache-busting `?v=15` manual di 26 tag.** Lupa menaikkan = pengguna memuat JS baru dengan CSS lama, atau sebaliknya. | `index.html` | UI rusak setelah deploy |
| B9 | **Stack trace ditampilkan ke pengguna** saat render gagal. | `app.js` | Membingungkan; bocor path internal |
| B10 | **`innerHTML` di mana-mana (±62 tempat).** Mayoritas sudah memakai `u.esc()`, tapi beberapa interpolasi data tanpa escape, misalnya `${w.pos}`, `${m.icon}`, `${hz}` di `data-say`. Aman selama data statis milik repo; jadi XSS jika kelak ada data dari luar (impor, API). | `views/*` | Risiko laten |
| B11 | **Tanpa CI.** Validator data hanya ada di scratchpad lokal; `main` langsung ke produksi tanpa lint, tes atau cek aksesibilitas. | repo | Regresi lolos ke produksi |

## C. Rencana perbaikan (dieksekusi di PR ini)

1. **Design system:**
   - `css/tokens.css` berisi token primitif + semantik, skala tipe (rasio 1,2), skala jarak (basis 4 px), 3 radius, elevasi, gerak.
   - Tema terang/gelap memakai pasangan warna yang lulus AA.
2. **`style.css` direfaktor ke token:**
   - gradien, garis tepi tebal dan kapital berjarak dihapus
   - ditambah `:focus-visible`, `prefers-reduced-motion`, target sentuh ≥ 44 px
   - sidebar penuh, navigasi ponsel bisa digulir
3. **Ikon SVG** (satu sprite inline, `aria-hidden`) menggantikan emoji di navigasi. Emoji dekoratif dibuang dari judul, label dan toast; emoji yang mewakili isi misi (`m.icon` dari data) tetap dipakai sebagai ilustrasi tunggal.
4. **Store:**
   - `normalize()` + `migrate()` dengan `SCHEMA_VERSION`
   - cadangan otomatis bila JSON rusak
   - sinkron antar tab via event `storage`
   - peringatan quota
   - penghitung simpan yang deterministik
5. **Router:** `AbortController` per halaman (`App.viewSignal`) supaya listener dilepas otomatis; error ditampilkan rapi (detail teknis dilipat).
6. **MutationObserver:** `takeRecords()` setelah memproses, supaya mutasi milik sendiri dibuang.
7. **Cache-busting:**
   - `tools/stamp-version.mjs` mengganti `?v=` dengan hash isi file.
   - CI gagal bila hash tidak cocok, jadi tidak ada lagi angka manual.
8. **CI/CD:**
   - GitHub Actions: ESLint, Stylelint, validator data, cek hash aset, smoke test Playwright (semua rute, tanpa error konsol), axe WCAG 2.2 AA, Lighthouse.
   - Preview Vercel per PR; produksi saat merge ke `main`.

## D. Hasil setelah perbaikan

| Ukuran | Sebelum | Sesudah |
|---|---|---|
| Temuan detektor unslop-anything | 204 (5 noticeable) | **35 (0 noticeable)** |
| Emoji di kode UI (`js/views`, `js/core`, `index.html`) | 280 | 0 di judul, label dan navigasi |
| axe WCAG 2.2 AA, pelanggaran serious/critical (14 rute × 2 tema × 2 ukuran layar) | 1.163 node | **0** (dijaga oleh tes di CI) |
| Error konsol di semua rute | 0 | 0 (dijaga oleh tes di CI) |

**Sisa 35 temuan minor** adalah gaya teks UI: em dash (22) dan titik tengah "·" sebagai pemisah meta (12). Keduanya perubahan *copy*. Sesuai aturan unslop ("jangan menulis ulang copy tanpa ditunjukkan"), keputusannya diserahkan ke pemilik konten dan tidak diubah di PR ini.

**Yang sengaja tidak diubah:**
- isi `js/data/*`, termasuk ikon emoji misi/unit yang tetap dipakai sebagai satu ilustrasi per kartu misi/unit
- struktur navigasi (8 tujuan tetap ada; di ponsel bilahnya bisa digulir)
- warna merek merah 中

**Belum dicek:**
- performa tidak diprofil di perangkat nyata; Lighthouse di CI hanya peringatan untuk performa
- pembaca layar sungguhan (NVDA/VoiceOver) belum dicoba; baru axe dan navigasi keyboard
