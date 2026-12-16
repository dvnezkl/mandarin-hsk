/* Validator data hanzi & sumber: setiap karakter HSK 1 punya data + sumber, CC-CEDICT, silabus 70 poin, tanya-jawab.
   Pemakaian: node tools/validate/vhz.js <repo>   (exit 1 bila ada masalah) */
global.window = globalThis;
const P = require("path").resolve(process.argv[2] || ".");
for (const f of ['curriculum','hsk1-a','hsk1-b','missions','hanzi','sources','syllabus','grammar-qa']) require(P + '/js/data/' + f + '.js');
const errs = [];
const W = HSK.units.flatMap(u => u.words.map(w => w[0]));
const chars = new Set(W.flatMap(w => [...w].filter(c => /[\u3400-\u9fff]/.test(c))));
for (const c of chars) if (!HSK.hanzi[c]) errs.push('hanzi kosong: ' + c);
for (const [c, v] of Object.entries(HSK.hanzi)) {
  if (!chars.has(c)) errs.push('hanzi bukan HSK1: ' + c);
  if (v.length !== 2 || !v[0] || !v[1]) errs.push('format hanzi: ' + c); if (!HSK.src.chars[c]) errs.push('sumber karakter kosong: ' + c);
}
for (const w of W) if (!HSK.src.words[w]) errs.push('CC-CEDICT kosong: ' + w);
// QA: kumulatif sampai misi pola tsb
const gIds = HSK.units.flatMap(u => u.grammar.map(g => g.id));
const misOfG = {}; HSK.missions.forEach((m, i) => m.grammar.forEach(g => misOfG[g] = i));
const names = Object.keys(HSK.names), PUN = /^[，。！？、；：]+$/, NUM = /^[零一二三四五六七八九十百千两]+$/;
for (const [g, q] of Object.entries(HSK.grammarQA)) {
  if (!gIds.includes(g)) { errs.push('QA grammar? ' + g); continue; }
  const idx = misOfG[g];
  const known = new Set(HSK.missions.slice(0, idx + 1).flatMap(m => m.words));
  const kc = new Set([...known].join(''));
  if (!q.ask || !q.answer || !q.rule || !q.pairs.length) errs.push('QA kurang: ' + g);
  q.pairs.forEach((p, k) => {
    if (p.length !== 6) errs.push(`QA ${g}#${k} panjang`);
    for (const s of [p[0], p[3]]) for (const t of s.split(' ')) {
      if (PUN.test(t) || known.has(t) || names.includes(t) || NUM.test(t) || [...t].every(c => kc.has(c))) continue;
      errs.push(`QA ${g}#${k} (misi ${idx + 1}) token belum dipelajari: ${t}  [${s}]`);
    }
  });
}
{ const Y = HSK.syllabus, G = HSK.units.flatMap(u => u.grammar.map(g => g.id));
  if (Y.items.length !== 70) errs.push('silabus bukan 70 poin');
  for (const g of G) if (!Y.map[g]) errs.push('grammar tanpa rujukan silabus: ' + g);
  for (const [g, m] of Object.entries(Y.map)) { if (!G.includes(g)) errs.push('map ke grammar tak ada: ' + g); for (const n of m[1]) if (n < 1 || n > 70) errs.push('no silabus salah: ' + g); if (m[0] === 'x' && !m[2]) errs.push('catatan kosong: ' + g); }
  const cov = new Set(Object.values(Y.map).flatMap(m => m[0] === 'x' ? [] : m[1]));
  for (let n = 1; n <= 70; n++) if (!cov.has(n) && !Y.base.includes(n)) errs.push('poin silabus belum tercakup: #' + n); }
console.log(`hanzi ${Object.keys(HSK.hanzi).length}/${chars.size} | CC-CEDICT ${Object.keys(HSK.src.words).length} kata | QA ${Object.keys(HSK.grammarQA).length} pola`);
console.log(errs.length ? errs.join('\n') : 'OK — tidak ada masalah');
process.exitCode = errs.length ? 1 : 0;
