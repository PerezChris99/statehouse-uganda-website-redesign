import { expect, test } from "@playwright/test";
import { routeInventory } from "../../src/routes.js";

const viewportWidths = [320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1440];
const routePaths = [...new Set([
  "/",
  ...routeInventory.map(({ path }) => path.replace(/:slug/g, "responsive-audit-record").replace(/:type/g, "news"))
])];

test("every static and representative parameterised route fits the responsive viewport matrix", async ({ page }) => {
  test.setTimeout(240_000);
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  for (const route of routePaths) {
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await page.locator("#root").waitFor({ state: "attached" });

    for (const width of viewportWidths) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      }));

      const geometry = await page.evaluate(() => {
        const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
        const documentWidth = Math.max(
          document.documentElement.scrollWidth,
          document.body?.scrollWidth || 0
        );
        const intentionallyScrollable = (element) => {
          let parent = element.parentElement;
          while (parent && parent !== document.body) {
            const overflowX = getComputedStyle(parent).overflowX;
            if (["auto", "scroll", "hidden", "clip"].includes(overflowX)) return true;
            parent = parent.parentElement;
          }
          return false;
        };

        const overflowingElements = [...document.body.querySelectorAll("*")]
          .filter((element) => {
            const style = getComputedStyle(element);
            if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return false;
            if (intentionallyScrollable(element)) return false;
            const rect = element.getBoundingClientRect();
            if (rect.width < 1 || rect.height < 1) return false;
            return rect.left < -1 || rect.right > viewportWidth + 1;
          })
          .slice(0, 5)
          .map((element) => ({
            tag: element.tagName.toLowerCase(),
            className: typeof element.className === "string" ? element.className : "",
            left: Math.round(element.getBoundingClientRect().left),
            right: Math.round(element.getBoundingClientRect().right)
          }));

        return { viewportWidth, documentWidth, overflowingElements };
      });

      expect(
        geometry.documentWidth,
        `${route} at ${width}px: document width was ${geometry.documentWidth}px`
      ).toBeLessThanOrEqual(width + 1);
      expect(
        geometry.overflowingElements,
        `${route} at ${width}px has visible elements outside the viewport`
      ).toEqual([]);
    }
  }

  expect(pageErrors, "no uncaught browser exceptions across the route matrix").toEqual([]);
});

test("primary navigation overview tiles stay two-up on phones and stack only at 320px", async ({ page }) => {
  for (const route of ["/the-presidency", "/the-state-house", "/the-government"]) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const grid = page.locator(".institution-card-grid").first();
    await expect(grid, `${route} overview grid should render`).toBeVisible();

    const phoneColumns = await grid.evaluate((element) =>
      getComputedStyle(element).gridTemplateColumns.trim().split(/\\s+/).length
    );
    expect(phoneColumns, `${route} should show two compact columns at 390px`).toBe(2);

    await page.setViewportSize({ width: 320, height: 844 });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    const narrowColumns = await grid.evaluate((element) =>
      getComputedStyle(element).gridTemplateColumns.trim().split(/\\s+/).length
    );
    expect(narrowColumns, `${route} should use one column at 320px`).toBe(1);
  }
});
