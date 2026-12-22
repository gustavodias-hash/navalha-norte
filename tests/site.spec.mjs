import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const WCAG_AA = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const PAGES = [
  { path: "/", lang: "pt-BR", other: "/en/" },
  { path: "/en/", lang: "en", other: "/" },
];
const WIDTHS = [390, 1440];

const expectNoViolations = async (page) => {
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_AA).analyze();
  expect(violations).toEqual([]);
};

let errors;
test.beforeEach(({ page }) => {
  errors = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("pageerror", (error) => errors.push(error.message));
});

for (const { path, lang, other } of PAGES) {
  for (const width of WIDTHS) {
    test(`${path} opens clean at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator("[data-wa]").first()).toHaveAttribute("href", /^https:\/\/wa\.me\/\d+\?text=/);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expectNoViolations(page);
      expect(errors).toEqual([]);
    });
  }

  test(`${path} opens a photo as soon as it loads, with the keyboard`, async ({ page }) => {
    // With the page timers stopped, the dialog opens only if the photo really loads: the 700 ms limit never fires.
    await page.clock.install();
    await page.goto(path);
    await page.clock.pauseAt(Date.now() + 60_000);
    const photo = page.locator("[data-lightbox]").first();
    const dialog = page.locator("[data-lightbox-dialog]");
    await photo.focus();
    await page.keyboard.press("Enter");
    await expect(dialog).toBeVisible();
    await page.clock.resume(); // axe needs the timers
    await expectNoViolations(page);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(photo).toBeFocused();
  });

  test(`${path} links to the other language`, async ({ page }) => {
    await page.goto(path);
    await page.locator(`.lang a[href^="${other}"]`).first().press("Enter");
    await expect(page).toHaveURL(new RegExp(`${other}(#.*)?$`));
  });
}
