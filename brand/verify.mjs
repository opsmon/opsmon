import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { preview } from "vite";
import tokens from "./tokens.json" with { type: "json" };

const write = process.argv.includes("--export");
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
const server = await preview({
  configFile: "brand/vite.config.js",
  preview: { host: "127.0.0.1", port: 4190 },
});
const url = server.resolvedUrls.local[0];
const context = await browser.newContext({ reducedMotion: "reduce", deviceScaleFactor: 1 });
const page = await context.newPage();
const errors = [];
page.on("pageerror", e => errors.push(e.message));
page.on("response", res => { if (res.status() >= 400) errors.push(res.url()); });
page.setDefaultTimeout(5000);

async function open(view) {
  await page.goto(url + "?view=" + view);
  await page.waitForSelector("main");
  await page.evaluate(() => document.fonts.ready);
  const style = await page.evaluate(() => {
    const css = getComputedStyle(document.documentElement);
    return {
      colors: Object.fromEntries(["text", "muted", "bg", "surface", "border"].map(k =>
        [k, css.getPropertyValue("--" + k).trim()])),
      fonts: [...document.fonts].filter(f => f.family === "Inter" && f.status === "loaded").length,
      family: css.getPropertyValue("--font").trim(),
    };
  });
  for (const [key, value] of Object.entries(style.colors)) assert.equal(value, tokens.colors.dark[key]);
  assert.equal(style.fonts, 2);
  assert.equal(style.family.replace(/\s+/g, " "), tokens.typography.family);
}

async function checkFrame(frame, format) {
  const { width, height, safe, maxTitle } = tokens.formats[format];
  const box = await frame.boundingBox();
  assert.equal(box.width, width);
  assert.equal(box.height, height);
  const title = await frame.locator("h2").innerText();
  assert(title.length <= maxTitle, title);
  const out = await frame.evaluate((el, pad) => {
    const rect = el.getBoundingClientRect();
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    const bad = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.textContent.trim()) continue;
      range.selectNodeContents(node);
      const b = range.getBoundingClientRect();
      if (b.x < rect.x + pad - 2 || b.right > rect.right - pad + 2 ||
          b.y < rect.y + pad - 2 || b.bottom > rect.bottom - pad + 2) bad.push(node.textContent);
    }
    return bad;
  }, safe);
  assert.deepEqual(out, [], title);
}

try {
  for (const width of [320, 390, 740, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await open("web");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    if (write && [390, 1440].includes(width)) {
      await page.screenshot({ path: 'brand/templates/web/' + (width === 390 ? 'mobile' : 'desktop') + '.png', fullPage: true });
    }
    await page.click(".hero .primary");
    assert(page.url().endsWith("#guide"));
    for (const checkbox of await page.getByRole("checkbox").all()) await checkbox.check();
    assert(await page.locator(".progress button").isEnabled());
    await page.click(".progress button");
    assert.equal(await page.locator("input:checked").count(), 0);
    if (width === 320 || width === 1440) {
      const { violations } = await new AxeBuilder({ page }).analyze();
      assert.deepEqual(violations.map(v => v.id), []);
    }
    await page.locator("h1").evaluate(el => el.textContent = "Как проверить обработку фоновых задач после переноса сервиса в Kubernetes");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert(await page.evaluate(() => document.querySelector("h1").getBoundingClientRect().bottom <=
      document.querySelector(".hero-lead").getBoundingClientRect().top));
  }
  console.log("Landing · 320–1440 px, long title, checklist, axe");
  for (const view of ["deck", "blank"]) {
    await page.emulateMedia({ media: "screen" });
    await open(view);
    await page.keyboard.press("ArrowRight");
    assert(await page.locator(".thesis").isVisible());
    await page.keyboard.press("Home");
    assert(await page.locator(".cover").isVisible());
    await page.emulateMedia({ media: "print" });
    const slides = page.locator(".artwork");
    assert.equal(await slides.count(), 7);
    for (const slide of await slides.all()) await checkFrame(slide, "slide");
    if (write && view === "deck") {
      await page.pdf({ path: "brand/templates/presentation/example.pdf", preferCSSPageSize: true, printBackground: true });
    }
    console.log(view, "· seven slides, keyboard, safe area");
  }
  await page.setViewportSize({ width: 1600, height: 1300 });
  await open("telegram");
  const cards = page.locator(".artwork");
  assert.equal(await cards.count(), 3);
  for (const card of await cards.all()) {
    const id = await card.getAttribute("id");
    await checkFrame(card, await card.evaluate(el => el.classList.contains("cover")) ? "cover" : "card");
    if (write) await card.screenshot({ path: "brand/templates/telegram/" + id + ".png" });
  }
  await page.emulateMedia({ media: "screen" });
  // Keep the user's clipboard intact during exports.
  await page.evaluate(() => {
    let text;
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async value => { text = value; },
      readText: async () => text,
    } });
  });
  for (const block of await page.locator(".copy").all()) {
    await block.locator("button").click();
    await block.getByText("Скопировано").waitFor();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await block.locator("p").innerText());
  }
  console.log("Telegram · 3 layouts, dimensions, safe area, clipboard");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
