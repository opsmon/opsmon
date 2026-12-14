import { chromium } from "@playwright/test";

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
try {
  for (const lang of ["ru", "en"]) {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    await page.emulateMedia({ media: "print" });
    await page.goto(`http://127.0.0.1:4173/opsmon/?lang=${lang}&theme=light`);
    await page.locator("#contact").waitFor();
    await page.evaluate(() => document.fonts.ready);
    const name = await page.locator("a[download]").getAttribute("href");
    await page.pdf({
      path: "public/assets/" + name.split("/").pop(),
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });
    await page.close();
  }
} finally {
  await browser.close();
}
