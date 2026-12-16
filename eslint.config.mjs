// ESLint (flat config): aturan "recommended" + global aplikasi. Fokus pada bug nyata
// (variabel tak terdefinisi, kode mati), bukan gaya penulisan.
import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["node_modules/", "test-results/", "playwright-report/", ".vercel/", "graphify-out/"] },
  js.configs.recommended,
  {
    files: ["js/**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "script",
      globals: { ...globals.browser, App: "writable", HSK: "writable", HanziWriter: "readonly" }
    },
    rules: {
      "no-unused-vars": ["warn", { args: "none", caughtErrors: "none" }],
      "no-empty": ["error", { allowEmptyCatch: true }],
      "no-misleading-character-class": "off"   // rentang hanzi [㐀-鿿] disengaja
    }
  },
  {
    files: ["api/**/*.js", "tools/validate/**/*.js"],
    languageOptions: { ecmaVersion: 2022, sourceType: "commonjs", globals: { ...globals.node, HSK: "writable" } },
    rules: { "no-unused-vars": ["warn", { args: "none", caughtErrors: "none" }] }
  },
  {
    files: ["tools/**/*.mjs", "*.mjs", "*.config.js"],
    languageOptions: { ecmaVersion: 2022, sourceType: "module", globals: { ...globals.node } }
  },
  {
    // Tes: kode Node, plus fungsi yang dijalankan di browser lewat page.evaluate()
    files: ["tests/**/*.mjs"],
    languageOptions: { ecmaVersion: 2022, sourceType: "module", globals: { ...globals.node, ...globals.browser } }
  }
];
