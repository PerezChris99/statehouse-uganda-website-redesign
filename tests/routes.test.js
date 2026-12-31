import { describe, expect, it } from "vitest";
import { routeInventory, resolveRoute, staticRoutes } from "../src/routes.js";

describe("complete route inventory", () => {
  it("contains every supplied static route family", () => {
    const required = [
      "/about-uganda",
      "/the-presidency",
      "/public-information",
      "/the-state-house",
      "/the-state-house/overview",
      "/the-state-house/history",
      "/the-state-house/past-presidents",
      "/the-state-house/administration",
      "/the-president",
      "/the-vice-president",
      "/the-first-lady",
      "/the-government/cabinet",
      "/the-government/institutional-atlas",
      "/public-information/documents",
      "/the-government/assented-bills",
      "/national-priorities",
      "/presidential-initiatives",
      "/media-centre/news",
      "/media-centre/speeches",
      "/media-centre/presidential-statements",
      "/media-centre/press-releases",
      "/media-centre/photos",
      "/media-centre/videos",
      "/contact-us",
      "/contact-us/protocol",
      "/client-charter",
      "/service-delivery-standards",
      "/strategic-development-plan",
      "/state-house-anti-corruption-unit",
      "/faqs",
      "/sitemap",
      "/search",
      "/legal/privacy",
      "/legal/terms",
      "/legal/cookies",
      "/legal/accessibility",
      "/legal/copyright",
      "/legal/disclaimer",
      "/legal/data-protection",
      "/legal/verify-official-site"
    ];
    for (const path of required) {
      expect(staticRoutes.some((route) => route.path === path), path).toBe(true);
    }
  });

  it("resolves dynamic detail routes without matching the wrong template", () => {
    expect(resolveRoute("/the-state-house/past-presidents/leader")).toMatchObject({kind:"pastPresident"});
    expect(resolveRoute("/the-government/assented-bills/bill-1")).toMatchObject({kind:"bill"});
    expect(resolveRoute("/presidential-initiatives/initiative-1")).toMatchObject({kind:"initiative"});
    expect(resolveRoute("/media-centre/category/economy")).toMatchObject({kind:"category"});
    expect(resolveRoute("/media-centre/speeches/speech-1")).toMatchObject({kind:"article"});
    expect(resolveRoute("/not-a-real-route")).toBeNull();
  });

  it("normalizes trailing slashes before resolving routes", () => {
    expect(resolveRoute("/the-president/")).toMatchObject({ kind: "profile" });
    expect(resolveRoute("/the-presidency/")).toMatchObject({ kind: "page" });
    expect(resolveRoute("/public-information/")).toMatchObject({ kind: "page" });
    expect(resolveRoute("/the-government/assented-bills/bill-1/")).toMatchObject({ kind: "bill" });
    expect(resolveRoute("/media-centre/news/")).toMatchObject({ kind: "mediaList" });
  });

  it("does not include parameterized routes in the static prerender list", () => {
    expect(staticRoutes.every((route) => !route.path.includes(":"))).toBe(true);
    expect(routeInventory.length).toBeGreaterThan(40);
  });
});
