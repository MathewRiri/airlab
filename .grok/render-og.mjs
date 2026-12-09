import { chromium } from "playwright";

const browser = await chromium.launch({
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 2,
});
await page.goto("file:///workspace/.grok/og-card.html", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
const box = await page.evaluate(() => {
  const h1 = document.querySelector("h1");
  const r = h1.getBoundingClientRect();
  return { w: r.width, h: r.height, x: r.x, y: r.y, text: h1.textContent };
});
console.log(JSON.stringify(box));
await page.screenshot({
  path: "/workspace/.grok/og-raw.png",
  type: "png",
  clip: { x: 0, y: 0, width: 1200, height: 630 },
});
await browser.close();
