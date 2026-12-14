import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: "*.spec.js",
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:4173",
    channel: process.env.PLAYWRIGHT_CHANNEL,
    headless: true,
    viewport: { width: 1440, height: 900 },
  },
  webServer: {
    command: "node tests/server.mjs",
    url: "http://127.0.0.1:4173/opsmon/",
    reuseExistingServer: true,
  },
  outputDir: "test-results",
});
