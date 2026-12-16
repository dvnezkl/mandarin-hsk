/* Ambil screenshot setiap rute (terang/gelap, desktop/ponsel) untuk PR.
   Pemakaian: node tools/screenshots.mjs <baseURL> <folderKeluaran> */
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const [base = "http://127.0.0.1:5173", out = "screenshots"] = process.argv.slice(2);
const ROUTES = ["", "misi", "misi/m01", "progres", "review", "lab", "kurikulum", "unit/h1u01/grammar", "jurnal", "pengaturan"];
const VIEWS = [
  { name: "desktop", viewport: { width: 1280, height: 860 } },
  { name: "mobile", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }
];
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
for (const scheme of ["light", "dark"]) {
  for (const v of VIEWS) {
    const ctx = await browser.newContext({ viewport: v.viewport, isMobile: v.isMobile, hasTouch: v.hasTouch, colorScheme: scheme, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    for (const r of ROUTES) {
      await page.goto(`${base}/#/${r}`);
      await page.waitForTimeout(400);
      const name = `${(r || "dashboard").replace(/\//g, "-")}_${v.name}_${scheme}.png`;
      await page.screenshot({ path: `${out}/${name}`, fullPage: v.name === "desktop" });
    }
    await ctx.close();
  }
}
await browser.close();
console.log("selesai:", out);
