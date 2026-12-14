import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL, headless: true });
await mkdir("docs/screenshots", { recursive: true });
if (process.argv[2] === "social") {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.goto("http://127.0.0.1:4173/opsmon/?lang=en&theme=dark");
  await page.addStyleTag({ content: `
    .header-controls, #main-nav, .actions, .hero-github, .byline span:last-child, .hero-lead, .section { display: none; }
    .site-header { border: 0; }
    .hero-inner { min-height: 554px; }
    .hero-copy { display: flex; flex-direction: column-reverse; }
    .role { font-size: 28px; }
    .portrait { margin-inline: -6%; }
  ` });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/assets/social-preview.png" });
  await browser.close();
  process.exit(0);
}
for (const [name, width, height] of [
  ["desktop", 1440, 1000],
  ["mobile", 390, 844],
])
  for (const [lang, theme] of [
    ["en", "dark"],
    ["ru", "light"],
  ]) {
    const page = await browser.newPage({
      reducedMotion: "reduce",
      viewport: { width, height },
      deviceScaleFactor: 1,
    });
    await page.goto(
      `http://127.0.0.1:4173/opsmon/?theme=${theme}&lang=${lang}`,
    );
    await page.evaluate(() => document.fonts.ready);
    const prefix = `docs/screenshots/${process.argv[2] || "final"}-${name}${lang === "en" ? "" : `-${lang}-${theme}`}`;
    await page.screenshot({ path: `${prefix}-viewport.png` });
    await page.screenshot({ path: `${prefix}.png`, fullPage: true });
    await page.close();
  }
await browser.close();
