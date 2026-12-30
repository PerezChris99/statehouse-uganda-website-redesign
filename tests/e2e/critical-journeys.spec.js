import { test, expect } from "@playwright/test";

test("visitor can navigate from home to the State House overview", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /the state house/i }).first().click();
  await expect(page).toHaveURL(/the-state-house/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("Cabinet route explains that unverified names are withheld", async ({ page }) => {
  await page.goto("/the-government/cabinet");
  await expect(page.getByRole("heading", { name: /cabinet/i }).first()).toBeVisible();
  await expect(page.getByText(/pending verification|mock api not available|no verified records/i)).toBeVisible();
});

test("search overlay opens and can be dismissed with Escape", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /search/i }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("contact and protocol demo controls cannot accept input", async ({ page }) => {
  await page.goto("/contact-us");
  const disabledInputs = page.locator("fieldset[disabled] input, fieldset[disabled] textarea, fieldset[disabled] button");
  await expect(disabledInputs.first()).toBeDisabled();
  await page.goto("/contact-us/protocol");
  await expect(page.locator("fieldset[disabled] input").first()).toBeDisabled();
});

test("mobile navigation opens at 320px without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: /open navigation/i }).click();
  await expect(page.getByRole("navigation", { name: /primary navigation/i })).toBeVisible();
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(320);
});
