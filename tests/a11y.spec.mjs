// Aksesibilitas: axe-core (WCAG 2.2 A/AA) di setiap rute, tema terang & gelap.
// Gagal bila ada pelanggaran berdampak "serious" atau "critical".
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { ROUTES } from "./routes.mjs";

for (const scheme of ["light", "dark"]) {
  test.describe(`tema ${scheme}`, () => {
    test.use({ colorScheme: scheme });
    for (const route of ROUTES) {
      test(`axe #/${route}`, async ({ page }) => {
        test.setTimeout(90_000);   // halaman Tracker memuat 300 kata: axe butuh waktu
        await page.goto(`/#/${route}`);
        await expect(page.locator("#view h1").first()).toBeVisible();
        const res = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        const bad = res.violations
          .filter((v) => v.impact === "serious" || v.impact === "critical")
          .map((v) => `${v.id} (${v.impact}) ×${v.nodes.length}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
        expect(bad, bad.join("\n")).toEqual([]);
      });
    }
  });
}
