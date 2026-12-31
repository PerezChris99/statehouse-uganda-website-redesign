import { expect, test } from "@playwright/test";
import { routeInventory } from "../../src/routes.js";

const viewportWidths = [320, 360, 375, 390, 430, 600, 768, 820, 900, 1024, 1280, 1440, 1920];
const routePaths = [...new Set([
  "/",
  ...routeInventory.map(({ path }) => path.replace(/:slug/g, "responsive-audit-record").replace(/:type/g, "news"))
])];

test("every static and representative parameterised route fits the responsive viewport matrix", async ({ page }) => {
  test.setTimeout(300_000);
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  for (const route of routePaths) {
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await page.locator("#root").waitFor({ state: "attached" });

    for (const width of viewportWidths) {
      await page.setViewportSize({ width, height: width <= 430 ? 844 : 960 });
      await page.evaluate(() => new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      }));

      const geometry = await page.evaluate(() => {
        const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
        const documentWidth = Math.max(
          document.documentElement.scrollWidth,
          document.body?.scrollWidth || 0
        );
        const isIntentionallyScrollable = (element) =>
          Boolean(element.closest('[data-scroll-region="table"]'));
        const isHidden = (element) => {
          let current = element;
          while (current && current !== document.documentElement) {
            const style = getComputedStyle(current);
            if (current.hidden || current.getAttribute("aria-hidden") === "true") return true;
            if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) <= 0.01) return true;
            current = current.parentElement;
          }
          return false;
        };

        const overflowingElements = [...document.body.querySelectorAll("*")]
          .filter((element) => {
            if (isHidden(element) || isIntentionallyScrollable(element)) return false;
            const rect = element.getBoundingClientRect();
            if (rect.width < 1 || rect.height < 1) return false;
            return rect.left < -1 || rect.right > viewportWidth + 1;
          })
          .slice(0, 8)
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              tag: element.tagName.toLowerCase(),
              className: typeof element.className === "string" ? element.className : "",
              left: Math.round(rect.left),
              right: Math.round(rect.right)
            };
          });

        const tableRegions = [...document.querySelectorAll('[data-scroll-region="table"]')]
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              left: Math.round(rect.left),
              right: Math.round(rect.right),
              clientWidth: element.clientWidth,
              scrollWidth: element.scrollWidth
            };
          });

        return { viewportWidth, documentWidth, overflowingElements, tableRegions };
      });

      expect(
        geometry.documentWidth,
        `${route} at ${width}px: document width was ${geometry.documentWidth}px`
      ).toBeLessThanOrEqual(width + 1);
      expect(
        geometry.overflowingElements,
        `${route} at ${width}px has visible elements outside the viewport`
      ).toEqual([]);
      for (const region of geometry.tableRegions) {
        expect(region.left, `${route} table scroller begins outside viewport at ${width}px`).toBeGreaterThanOrEqual(-1);
        expect(region.right, `${route} table scroller ends outside viewport at ${width}px`).toBeLessThanOrEqual(width + 1);
      }
    }
  }

  expect(pageErrors, "no uncaught browser exceptions across the route matrix").toEqual([]);
});

test("overview card grids remain compact across the mobile width range", async ({ page }) => {
  const overviewRoutes = [
    "/about-uganda",
    "/the-presidency",
    "/the-state-house",
    "/the-state-house/overview",
    "/the-state-house/administration",
    "/the-government",
    "/the-government/constitution",
    "/the-government/assented-bills",
    "/national-priorities",
    "/presidential-initiatives",
    "/media-centre",
    "/public-information"
  ];

  for (const route of overviewRoutes) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const grids = page.locator(".route-content .institution-card-grid, .route-content .constitutional-reference-grid");
    const gridCount = await grids.count();
    if (gridCount === 0) continue;

    for (let index = 0; index < gridCount; index += 1) {
      const grid = grids.nth(index);
      const phoneColumns = await grid.evaluate((element) =>
        getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).length
      );
      expect(phoneColumns, `${route} grid ${index + 1} should show two columns at 390px`).toBe(2);
    }

    await page.setViewportSize({ width: 320, height: 844 });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    for (let index = 0; index < gridCount; index += 1) {
      const narrowColumns = await grids.nth(index).evaluate((element) =>
        getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).length
      );
      expect(narrowColumns, `${route} grid ${index + 1} should use one column at 320px`).toBe(1);
    }
  }
});

test("mobile navigation stays fixed to the bottom and leaves document clearance", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const dock = page.locator(".mobile-tabbar").first();
  await expect(dock).toBeVisible();

  const metrics = await dock.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return {
      position: getComputedStyle(element).position,
      bottomGap: Math.round(window.innerHeight - rect.bottom),
      width: Math.round(rect.width),
      viewportWidth: document.documentElement.clientWidth,
      bodyPaddingBottom: parseFloat(getComputedStyle(document.body).paddingBottom) || 0
    };
  });
  expect(metrics.position).toBe("fixed");
  expect(metrics.bottomGap).toBeLessThanOrEqual(1);
  expect(metrics.width).toBe(metrics.viewportWidth);
  expect(metrics.bodyPaddingBottom).toBeGreaterThanOrEqual(68);
});

test("large text scaling does not introduce page-level horizontal scrolling", async ({ page }) => {
  for (const route of ["/the-state-house/overview", "/the-government", "/public-information/documents"]) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
    });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const widths = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
    }));
    expect(widths.document, `${route} overflows at 200% root text size`).toBeLessThanOrEqual(widths.viewport + 1);
  }
});
