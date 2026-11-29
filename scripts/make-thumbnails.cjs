// Screenshots every demo listed in app.js into assets/previews/<id>.jpg
// Requires Playwright with Chromium. Rerun after a demo's design changes.
const { chromium } = require("playwright");
const { readFileSync, mkdirSync } = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const app = readFileSync(path.join(root, "app.js"), "utf8");
const demos = [...app.matchAll(/\{ id: "([\w-]+)", name: "[^"]+", tagline[^\n]*?url: "([^"]+)"/g)];

(async () => {
  if (!demos.length) throw new Error("No demos found in app.js");
  mkdirSync(path.join(root, "assets/previews"), { recursive: true });
  const browser = await chromium.launch();
  for (const [, id, url] of demos) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 0.5 });
    const response = await page.goto(url, { waitUntil: "load", timeout: 60000 });
    if (!response.ok()) throw new Error(`${url} returned HTTP ${response.status()}`);
    await page.waitForTimeout(5000);
    await page.screenshot({ path: path.join(root, `assets/previews/${id}.jpg`), type: "jpeg", quality: 75 });
    await page.close();
    console.log(`OK ${id}`);
  }
  await browser.close();
  console.log(`Saved ${demos.length} previews.`);
})().catch((e) => { console.error(e.message); process.exit(1); });
