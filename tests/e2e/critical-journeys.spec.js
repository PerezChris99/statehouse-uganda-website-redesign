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

test("iPhone-style bottom navigation exposes all remaining sections without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");
  await expect(page.locator(".mobile-tabbar")).toBeVisible();
  await expect(page.locator(".primary-navigation")).toBeHidden();
  await page.getByRole("button", { name: "More" }).click();
  await expect(page.getByRole("heading", { name: "All sections" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Institutional Atlas" })).toBeVisible();
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(320);
});

test("desktop navigation dropdown is above the page hero", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.getByRole("button", { name: /Government/i }).click();
  const menu = page.locator("#menu--the-government");
  await expect(menu).toBeVisible();
  const box = await menu.boundingBox();
  const menuOwnsCenter = await page.evaluate(({ x, y }) => {
    const element = document.elementFromPoint(x, y);
    return Boolean(element?.closest(".mega-menu"));
  }, { x: box.x + box.width / 2, y: box.y + Math.min(box.height / 2, 30) });
  expect(menuOwnsCenter).toBe(true);
});

test("visitor can explore the constitutional atlas", async ({ page }) => {
  await page.goto("/the-government/institutional-atlas");
  await expect(page.getByRole("heading", { name: "Institutional Atlas" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Executive" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Legislature" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Judiciary" })).toBeVisible();
});

test("visitor can search original-publisher document references", async ({ page }) => {
  await page.goto("/public-information/documents");
  await page.getByLabel("Search references").fill("client charter");
  await expect(page.getByRole("heading", { name: "State House Client Charter" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Strategic Plan III/i })).toHaveCount(0);
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.getByRole("heading", { name: /Strategic Plan III/i })).toBeVisible();
});

test("history explorer filters a source-backed timeline", async ({ page }) => {
  await page.goto("/the-state-house/history");
  await page.getByRole("button", { name: "1966" }).click();
  await expect(page.getByRole("heading", { name: "Entebbe as State House" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Independence" })).toHaveCount(0);
});
