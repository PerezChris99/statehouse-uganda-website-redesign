const HERO_IMAGE_WIDTHS = [480, 768, 1024, 1440];

export function optimizedImageUrl(sourceUrl, width = 1280, quality = 76) {
  const params = new URLSearchParams({
    url: sourceUrl,
    w: String(width),
    q: String(quality)
  });
  return `/.netlify/images?${params.toString()}`;
}

export function optimizedImageSrcSet(sourceUrl, widths = HERO_IMAGE_WIDTHS, quality = 76) {
  return widths.map((width) => `${optimizedImageUrl(sourceUrl, width, quality)} ${width}w`).join(", ");
}

export function optimizedHeroImageProps(sourceUrl, { sizes = "100vw", width = 1280, quality = 76 } = {}) {
  return {
    src: optimizedImageUrl(sourceUrl, width, quality),
    srcSet: optimizedImageSrcSet(sourceUrl, HERO_IMAGE_WIDTHS, quality),
    sizes
  };
}

/**
 * When the edge transformer cannot serve a source, retry the original public
 * asset once. A failed CDN request is never allowed to leave a stale srcset.
 */
export function fallbackToOriginalImage(event, originalUrl) {
  const image = event.currentTarget;
  if (image.dataset.originalFallback === "true") {
    image.dataset.imageFailed = "true";
    return false;
  }

  image.dataset.originalFallback = "true";
  image.removeAttribute("srcset");
  image.removeAttribute("sizes");
  image.src = originalUrl;
  return true;
}

/**
 * Warm the exact responsive image family before a slideshow transition. The
 * CDN transformation is tried first; the original Wikimedia file is the
 * one-time fallback.
 */
export function preloadHeroImage(sourceUrl, { sizes = "100vw", width = 1280, quality = 76 } = {}) {
  return new Promise((resolve) => {
    const image = new Image();
    let triedOriginal = false;
    let settled = false;

    const finish = async (success) => {
      if (settled) return;
      if (success && image.naturalWidth > 0) {
        try {
          await image.decode?.();
        } catch {
          // Some engines reject decode() even though the image is paintable.
        }
        if (settled) return;
        settled = true;
        resolve(true);
        return;
      }

      if (!triedOriginal) {
        triedOriginal = true;
        image.removeAttribute("srcset");
        image.removeAttribute("sizes");
        image.src = sourceUrl;
        return;
      }

      settled = true;
      resolve(false);
    };

    image.decoding = "async";
    image.sizes = sizes;
    image.srcset = optimizedImageSrcSet(sourceUrl, HERO_IMAGE_WIDTHS, quality);
    image.onload = () => { void finish(true); };
    image.onerror = () => { void finish(false); };
    image.src = optimizedImageUrl(sourceUrl, width, quality);

    if (image.complete && image.naturalWidth > 0) void finish(true);
  });
}
