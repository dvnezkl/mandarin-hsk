// Smoke test: setiap rute termuat tanpa error konsol/halaman, punya judul, dan navigasi menandai halaman aktif.
import { test, expect } from "@playwright/test";
import { ROUTES } from "./routes.mjs";

const KEY = "hsk-tracker-v1";

function watchErrors(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`); });
  return errors;
}

for (const route of ROUTES) {
  test(`rute #/${route} termuat tanpa error`, async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto(`/#/${route}`);
    await expect(page.locator("#view h1").first()).toBeVisible();
    await expect(page.locator("#view")).not.toContainText("gagal dimuat");
    await expect(page.locator('.nav-item[aria-current="page"]')).toHaveCount(1);
    expect(errors).toEqual([]);
  });
}

test("data localStorage rusak: dicadangkan, aplikasi tetap jalan", async ({ page }) => {
  await page.addInitScript((k) => { if (!sessionStorage.getItem("seeded")) { localStorage.setItem(k, "{rusak"); sessionStorage.setItem("seeded", "1"); } }, KEY);
  await page.goto("/#/");
  await expect(page.locator("#view h1")).toBeVisible();
  await expect(page.locator("#toast")).toContainText("tidak terbaca");
  const backups = await page.evaluate((k) => Object.keys(localStorage).filter((x) => x.startsWith(`${k}.rusak-`)), KEY);
  expect(backups.length).toBe(1);
  expect(await page.evaluate((b) => localStorage.getItem(b), backups[0])).toBe("{rusak");
});

test("data bentuk salah (impor lama/edit manual) dinormalisasi, semua halaman tetap jalan", async ({ page }) => {
  const errors = watchErrors(page);
  await page.addInitScript((k) => {
    if (!sessionStorage.getItem("seeded")) {
      localStorage.setItem(k, JSON.stringify({ version: 1, srs: null, log: {}, days: { "2026-01-01": null }, settings: "x" }));
      sessionStorage.setItem("seeded", "1");
    }
  }, KEY);
  for (const r of ["", "review", "progres", "jurnal", "pengaturan"]) {
    await page.goto(`/#/${r}`);
    await expect(page.locator("#view h1").first()).toBeVisible();
  }
  expect(await page.evaluate(() => window.App.store.state.version)).toBe(2);
  expect(errors).toEqual([]);
});

test("listener keyboard halaman lama dilepas saat pindah halaman", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/#/unit/h1u01");
  await page.goto("/#/");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("1");
  await expect(page.locator("#view h1")).toBeVisible();
  expect(errors).toEqual([]);
});
