// Vyrobí public/og-image.png a public/og-ai.png z og.html.
// Použití: node scripts/og/render.mjs   (Playwright se bere z cache skillu ux-audit, UX_AUDIT_CACHE ji přepíše)
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const cache = process.env.UX_AUDIT_CACHE || path.join(os.homedir(), ".cache", "ux-audit");
const { chromium } = createRequire(path.join(cache, "noop.js"))("playwright");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [v, out] of [["main", "og-image.png"], ["ai", "og-ai.png"]]) {
  await page.goto(`${pathToFileURL(path.join(here, "og.html")).href}?v=${v}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(here, "../../public", out) });
}
await browser.close();
