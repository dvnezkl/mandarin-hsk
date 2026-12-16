/* Cache-busting otomatis: setiap ?v= di index.html diganti dengan hash isi file yang dirujuk.
   Hanya file yang berubah yang mendapat URL baru, jadi browser tidak pernah memakai campuran
   JS baru + CSS lama setelah deploy.

   Pemakaian:
     node tools/stamp-version.mjs          tulis ulang index.html
     node tools/stamp-version.mjs --check  hanya periksa (dipakai CI); exit 1 bila ada yang usang */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const INDEX = join(ROOT, "index.html");
const check = process.argv.includes("--check");

// Hash dari isi dengan akhir baris LF, supaya hasilnya sama di Windows (CRLF) dan Linux (CI).
const hashOf = (path) => createHash("sha256").update(readFileSync(join(ROOT, path), "utf8").replace(/\r\n/g, "\n")).digest("hex").slice(0, 10);

const html = readFileSync(INDEX, "utf8");
const stale = [];
let count = 0;
const out = html.replace(/((?:href|src)=")([^"?#]+\.(?:css|js))\?v=([^"]*)"/g, (m, attr, path, old) => {
  count++;
  const v = hashOf(path);
  if (v !== old) stale.push(`${path}: ${old} → ${v}`);
  return `${attr}${path}?v=${v}"`;
});

if (!count) { console.error("Tidak ada aset ?v= di index.html"); process.exit(1); }
if (check) {
  if (stale.length) {
    console.error(`${stale.length} aset punya ?v= usang. Jalankan: npm run build:version\n  ` + stale.join("\n  "));
    process.exit(1);
  }
  console.log(`OK: ${count} aset, semua ?v= cocok dengan isi file.`);
} else {
  if (out !== html) writeFileSync(INDEX, out);
  console.log(stale.length ? `Diperbarui ${stale.length} dari ${count} aset.` : `Semua ${count} aset sudah terbaru.`);
}
