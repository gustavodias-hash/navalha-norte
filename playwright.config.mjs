import { defineConfig } from "@playwright/test";

// With SITE_URL, the tests run against a published site and no local server starts.
const siteUrl = process.env.SITE_URL;
const localUrl = "http://localhost:8788";
const ci = !!process.env.CI;

export default defineConfig({
  testDir: "tests",
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  failOnFlakyTests: ci,
  // The HTML report never opens by itself
  reporter: ci ? [["github"], ["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: siteUrl || localUrl,
    headless: true,
    reducedMotion: "reduce",
    trace: "on-first-retry",
  },
  webServer: siteUrl ? undefined : {
    command: "npx wrangler dev --port 8788",
    url: localUrl,
    reuseExistingServer: false,
  },
});
