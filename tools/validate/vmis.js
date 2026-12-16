/* Validator data misi: urutan kata/grammar, karakter yang dipakai sudah dipelajari, bentuk soal.
   Pemakaian: node tools/validate/vmis.js <repo>   (exit 1 bila ada masalah) */
global.window = globalThis;
const P = require("path").resolve(process.argv[2] || ".");
for (const f of ['curriculum','hsk1-a','hsk1-b','missions']) require(P + '/js/data/' + f + '.js');
const units = HSK.units, M = HSK.missions;
const allWords = units.flatMap(u => u.words.map(w => w[0]));
const allG = units.flatMap(u => u.grammar.map(g => g.id));
const seenW = {}, seenG = {}; let errs = [];
const unitIdx = Object.fromEntries(units.map((u,i)=>[u.id,i]));
let prevUnit = -1;
const names = Object.keys(HSK.names);
const NUM = /^[零一二三四五六七八九十百千两]+$/;
const PUN = /^[，。！？、；：,.!?]+$/;
const known = new Set();
for (const m of M) {
  if (unitIdx[m.unit] === undefined) errs.push(m.id+' unit?');
  if (unitIdx[m.unit] < prevUnit) errs.push(m.id+' unit order'); prevUnit = unitIdx[m.unit];
  for (const w of m.words) { if (!allWords.includes(w)) errs.push(`${m.id} kata bukan HSK1: ${w}`); if (seenW[w]) errs.push(`${m.id} kata dobel ${w} (juga ${seenW[w]})`); seenW[w]=m.id; known.add(w); }
  for (const g of m.grammar) { if (!allG.includes(g)) errs.push(`${m.id} grammar? ${g}`); if (seenG[g]) errs.push(`${m.id} grammar dobel ${g}`); seenG[g]=m.id; }
  const knownChars = new Set([...known].join('') + names.join(''));
  const numsOk = seenW['十'];
  m.tasks.forEach((t, i) => {
    if (t[0] === 'build') {
      if (t.length !== 5) errs.push(`${m.id}#${i} panjang build ${t.length}`);
      const toks = t[2].split(' ');
      if (toks.filter(x=>!PUN.test(x)).length < 2) errs.push(`${m.id}#${i} token < 2`);
      for (const tk of toks) {
        if (PUN.test(tk) || known.has(tk) || names.includes(tk) || (numsOk && NUM.test(tk))) continue;
        errs.push(`${m.id}#${i} token belum dipelajari: ${tk}  (${t[2]})`);
      }
    } else if (t[0] === 'reply') {
      if (t.length !== 7 || t[5].length !== 3) errs.push(`${m.id}#${i} bentuk reply salah`);
      for (const c of t[2]) if (/[\u3400-\u9fff]/.test(c) && !knownChars.has(c)) errs.push(`${m.id}#${i} karakter ucapan belum dipelajari: ${c} (${t[2]})`);
    } else errs.push(`${m.id}#${i} tipe? ${t[0]}`);
  });
  if (m.tasks.length < 4) errs.push(`${m.id} soal < 4`);
}
for (const w of allWords) if (!seenW[w]) errs.push('kata belum masuk misi: ' + w);
for (const g of allG) if (!seenG[g]) errs.push('grammar belum masuk misi: ' + g);
console.log(`misi ${M.length} | kata ${Object.keys(seenW).length}/${allWords.length} | grammar ${Object.keys(seenG).length}/${allG.length} | soal ${M.reduce((a,m)=>a+m.tasks.length,0)}`);
console.log(errs.length ? errs.join('\n') : 'OK — tidak ada masalah');
process.exitCode = errs.length ? 1 : 0;
