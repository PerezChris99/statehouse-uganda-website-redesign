import { describe, expect, it, vi } from "vitest";
import {
  fallbackToOriginalImage,
  optimizedHeroImageProps,
  optimizedImageUrl,
  optimizedImageSrcSet
} from "../src/components/media/optimizedHeroImage.js";

const source = "https://thumb.wikimedia.org/wikipedia/commons/example.jpg";

describe("Netlify hero image delivery", () => {
  it("uses the same-origin Image CDN with an encoded public source URL", () => {
    const result = optimizedImageUrl(source, 768, 76);
    expect(result).toMatch(/^\/\.netlify\/images\?/);
    expect(result).toContain(encodeURIComponent(source));
    expect(result).toContain("w=768");
    expect(result).toContain("q=76");
  });

  it("creates responsive source candidates and a high-resolution fallback", () => {
    const props = optimizedHeroImageProps(source, { sizes: "100vw", width: 1280, quality: 76 });
    expect(props.src).toBe(optimizedImageUrl(source, 1280, 76));
    expect(props.sizes).toBe("100vw");
    expect(props.srcSet).toBe(optimizedImageSrcSet(source));
    expect(props.srcSet).toContain("480w");
    expect(props.srcSet).toContain("1440w");
  });

  it("retries the public original only once when an Image CDN request fails", () => {
    const image = {
      dataset: {},
      removeAttribute: vi.fn(),
      src: ""
    };
    const event = { currentTarget: image };

    expect(fallbackToOriginalImage(event, source)).toBe(true);
    expect(image.src).toBe(source);
    expect(image.removeAttribute).toHaveBeenCalledWith("srcset");
    expect(image.removeAttribute).toHaveBeenCalledWith("sizes");

    expect(fallbackToOriginalImage(event, source)).toBe(false);
    expect(image.dataset.imageFailed).toBe("true");
  });
});
