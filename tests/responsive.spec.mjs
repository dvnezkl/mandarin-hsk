// Tes responsif: setiap rute di 8 ukuran layar (ponsel kecil s.d. desktop lebar, plus ponsel mendatar).
// Diperiksa: tidak ada guliran horizontal halaman, tidak ada elemen yang keluar layar,
// target sentuh >= 24px (WCAG 2.2 AA 2.5.8), teks >= 11px, semua menu navigasi terjangkau,
// panel menu "Lainnya" di ponsel memuat semua tujuan, dan pop-up goresan muat di layar.
// Batas teks 11px = token --fs-2xs, batas bawah design system (hanya untuk label kecil).
// AUDIT=1 → hanya mencatat temuan ke test-results/responsive/<ukuran>.json (tidak gagal).
import { test, expect } from "@playwright/test";
import { writeFileSync, mkdirSync } from "node:fs";
import { ROUTES } from "./routes.mjs";

export const VIEWPORTS = [
  { name: "ponsel-320", width: 320, height: 640, mobile: true },
  // font sistem bisa lebih lebar di perangkat lain (Linux/Android): paksa font lebar agar luapan ketahuan di mana pun tes dijalankan
  { name: "ponsel-320-font-lebar", width: 320, height: 640, mobile: true, wideFont: true },
  { name: "ponsel-360", width: 360, height: 780, mobile: true },
  { name: "ponsel-390", width: 390, height: 844, mobile: true },
  { name: "ponsel-mendatar", width: 740, height: 360, mobile: true },
  { name: "tablet-768", width: 768, height: 1024, mobile: true },
  { name: "laptop-1024", width: 1024, height: 768, mobile: false },
  { name: "desktop-1440", width: 1440, height: 900, mobile: false }
];
const AUDIT = !!process.env.AUDIT;
// selain rute smoke test: semua langkah misi, semua bagian Acuan, semua tab skill unit
const EXTRA = [
  "misi/m01/masalah", "misi/m01/tantangan", "misi/m01/ucapkan", "misi/m41/pola", "misi/m41/tantangan", "progres/misi",
  ...["tones", "quiz", "scope", "initials", "finals", "syllables", "sandhi", "hanzi"].map((s) => `lab/${s}`),
  ...["reading", "listening", "speaking", "writing"].map((s) => `unit/h1u08/${s}`)
];
const ALL = [...ROUTES, ...EXTRA];

/* dijalankan di dalam halaman: kumpulkan masalah tata letak */
function inspect() {
  const vw = document.documentElement.clientWidth, out = { overflowX: 0, offscreen: [], smallTargets: [], tinyText: [], navUnreachable: [] };
  const sel = (el) => el.id ? `#${el.id}` : `${el.tagName.toLowerCase()}${el.classList.length ? "." + [...el.classList].slice(0, 2).join(".") : ""}`;
  const visible = (el) => { const r = el.getBoundingClientRect(), cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none"; };
  // apakah elemen berada di dalam kontainer yang memang bisa digulir horizontal
  const inScroller = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) { const o = getComputedStyle(p).overflowX; if ((o === "auto" || o === "scroll" || o === "hidden" || o === "clip") && p.scrollWidth > p.clientWidth) return true; } return false; };
  out.overflowX = Math.max(0, document.documentElement.scrollWidth - vw);
  for (const el of document.querySelectorAll("#view *, .sidebar *, nav *")) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    if ((r.right > vw + 1 || r.left < -1) && !inScroller(el) && !el.closest(".sr-only")) out.offscreen.push(`${sel(el)} (${Math.round(r.left)}→${Math.round(r.right)})`);
  }
  for (const el of document.querySelectorAll("#view a, #view button, #view input, #view select, #view textarea, nav a, nav button")) {
    if (!visible(el) || el.closest(".sr-only")) continue;
    // kotak centang di dalam <label>: yang diklik adalah label-nya
    const r = (el.type === "checkbox" || el.type === "radio") && el.closest("label") ? el.closest("label").getBoundingClientRect() : el.getBoundingClientRect();
    const inline = getComputedStyle(el).display === "inline" && el.tagName === "A";   // tautan di dalam kalimat dikecualikan (WCAG 2.5.8)
    if (!inline && (r.width < 24 || r.height < 24)) out.smallTargets.push(`${sel(el)} ${Math.round(r.width)}×${Math.round(r.height)}`);
  }
  const walker = document.createTreeWalker(document.querySelector("#view") || document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n; (n = walker.nextNode());) {
    const el = n.parentElement; if (!n.nodeValue.trim() || seen.has(el) || !visible(el)) continue; seen.add(el);
    const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 10.95) out.tinyText.push(`${sel(el)} ${fs}px "${n.nodeValue.trim().slice(0, 20)}"`);
  }
  // setiap item navigasi harus terlihat, atau bisa dicapai dengan menggulir kontainernya
  for (const a of document.querySelectorAll(".nav-item")) {
    if ((a.closest(".nav-more") || a.id === "navMoreBtn") && !visible(a)) continue;   // tombol "Lainnya" hanya ada di ponsel   // di ponsel: diperiksa terpisah lewat tombol "Lainnya"
    if (!visible(a)) { out.navUnreachable.push(a.textContent.trim()); continue; }
    const r = a.getBoundingClientRect();
    if ((r.right > vw + 1 || r.bottom > innerHeight + 1) && !inScroller(a)) out.navUnreachable.push(a.textContent.trim());
  }
  for (const k of ["offscreen", "smallTargets", "tinyText"]) out[k] = [...new Set(out[k])];
  return out;
}

test.describe("responsif", () => {

  for (const vp of VIEWPORTS) {
    test(`${vp.name}: semua rute rapi`, async ({ browser }) => {
      test.skip(test.info().project.name !== "desktop", "dijalankan sekali saja (ukuran layar diatur sendiri)");
      test.setTimeout(180_000);
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.mobile, hasTouch: vp.mobile, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      const bad = [];
      for (const route of ALL) {
        await page.goto(`/#/${route}`);
        await page.locator("#view h1").first().waitFor();
        if (vp.wideFont) await page.addStyleTag({ content: "body, button, input, select { font-family: Verdana, \"DejaVu Sans\", sans-serif !important; letter-spacing: 0.02em; }" });
        const r = await page.evaluate(inspect);
        const problems = { overflowX: r.overflowX, offscreen: r.offscreen.slice(0, 8), smallTargets: r.smallTargets.slice(0, 8), tinyText: r.tinyText.slice(0, 8), navUnreachable: r.navUnreachable,
          counts: { offscreen: r.offscreen.length, smallTargets: r.smallTargets.length, tinyText: r.tinyText.length } };
        if (r.overflowX || r.offscreen.length || r.smallTargets.length || r.tinyText.length || r.navUnreachable.length) bad.push({ route, ...problems });
      }
      // ponsel/tablet: tombol "Lainnya" membuka panel; setiap tujuan terlihat utuh di layar dan bisa disentuh
      const moreBtn = page.locator("#navMoreBtn");
      if (await moreBtn.isVisible()) {
        await moreBtn.click();
        await expect(moreBtn).toHaveAttribute("aria-expanded", "true");
        const items = await page.locator("#navMore .nav-item").evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { t: e.textContent.trim(), ok: r.width >= 24 && r.height >= 24 && r.left >= 0 && r.top >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 }; }));
        if (items.length !== 5 || items.some((i) => !i.ok)) bad.push({ route: "menu Lainnya", items });
        await page.keyboard.press("Escape");
        await expect(moreBtn).toHaveAttribute("aria-expanded", "false");
        await expect(moreBtn).toBeFocused();
      }
      // pop-up goresan + bedah hanzi harus muat di layar
      await page.goto("/#/misi/m06/kosakata");
      await page.locator("#view h1").first().waitFor();
      await page.evaluate(() => window.App.strokes.open("学生"));
      const modal = page.locator("#strokeModal .modal");
      await modal.waitFor();
      const m = await modal.evaluate((el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, vw: document.documentElement.clientWidth, vh: innerHeight, overflowX: el.scrollWidth - el.clientWidth }; });
      if (m.left < 0 || m.right > m.vw + 1 || m.top < 0 || m.bottom > m.vh + 1 || m.overflowX > 1) bad.push({ route: "modal goresan", modal: m });
      if (AUDIT) { mkdirSync("test-results/responsive", { recursive: true }); writeFileSync(`test-results/responsive/${vp.name}.json`, JSON.stringify(bad, null, 1)); }
      await ctx.close();
      if (!AUDIT) expect(bad, JSON.stringify(bad, null, 1)).toEqual([]);
    });
  }

});
