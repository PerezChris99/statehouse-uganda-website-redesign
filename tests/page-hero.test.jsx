import { describe, expect, it } from "vitest";
import { pageHeroPhotos, pageHeroPhotoByRoute } from "../src/data/pageHeroPhotos.js";
import { optimizedHeroImageProps } from "../src/components/media/optimizedHeroImage.js";

describe("route-specific institutional page hero photography", () => {
  it("provides source, attribution, licence and alternative text for every image", () => {
    for (const [key, photo] of Object.entries(pageHeroPhotos)) {
      expect(photo.url, key).toMatch(/^https:\/\//);
      expect(photo.alt, key).toBeTruthy();
      expect(photo.caption, key).toBeTruthy();
      expect(photo.credit, key).toBeTruthy();
      expect(photo.sourceUrl, key).toMatch(/^https:\/\//);
      expect(photo.license, key).toBeTruthy();
      expect(photo.licenseUrl, key).toMatch(/^https:\/\//);
    }
  });

  it("maps the principal page families to relevant contextual photographs", () => {
    expect(pageHeroPhotoByRoute["/the-government"]).toBe("parliament");
    expect(pageHeroPhotoByRoute["/the-government/judiciary"]).toBe("supremeCourt");
    expect(pageHeroPhotoByRoute["/the-government/legislature"]).toBe("parliament");
    expect(pageHeroPhotoByRoute["/national-priorities"]).toBe("coffeeFarmers");
    expect(pageHeroPhotoByRoute["/presidential-initiatives"]).toBe("coffeePlantation");
    expect(pageHeroPhotoByRoute["/media-centre"]).toBe("mediaPress");
    expect(pageHeroPhotoByRoute["/public-information"]).toBe("schools");
  });

  it("does not reuse the same image for distinct main content families", () => {
    const familyRoutes = [
      "/the-government",
      "/the-government/judiciary",
      "/national-priorities",
      "/presidential-initiatives",
      "/media-centre",
      "/public-information"
    ];
    const imageKeys = familyRoutes.map((route) => pageHeroPhotoByRoute[route]);
    expect(new Set(imageKeys).size).toBe(imageKeys.length);
  });

  it("does not leave page route mappings pointing to missing catalogue entries", () => {
    for (const [route, imageKey] of Object.entries(pageHeroPhotoByRoute)) {
      expect(pageHeroPhotos[imageKey], route).toBeDefined();
    }
  });

  it("routes page hero images through same-origin responsive Netlify image transforms", () => {
    const props = optimizedHeroImageProps(pageHeroPhotos.parliament.url, { sizes: "100vw", width: 1280 });
    expect(props.src).toMatch(/^\/\.netlify\/images\?/);
    expect(props.srcSet).toContain("480w");
    expect(props.srcSet).toContain("1440w");
    expect(props.src).toContain(encodeURIComponent(pageHeroPhotos.parliament.url));
  });
});
