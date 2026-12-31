# Performance targets and measurement

## Targets from the project specification

- Lighthouse performance: at least 95 on home, a speech page, Cabinet, Media Centre, Contact and a legal page.
- LCP: at most 2.0 seconds on representative mobile/3G conditions.
- CLS: at most 0.05.
- INP: at most 200ms.
- Initial JavaScript: at most 150KB gzip.
- Initial CSS: at most 40KB gzip.
- No third-party script on the critical path.
- Route templates should be split where bundle analysis shows a benefit; below-the-fold imagery should lazy load.

## Implemented foundations

- Vite production build and static pre-render are configured.
- React vendor chunk is separated.
- Hero and route-header images use responsive Netlify Image CDN transforms with explicit Wikimedia source-host allow-listing; the first homepage image is preloaded and galleries remain lazy-loaded.
- Gallery images lazy load and videos use preload=none.
- No tracking or advertising scripts are included.
- CSS prefers responsive layout and system-level reduced motion.

## Current measurement status

No production build, deployed preview, Lighthouse run, bundle analyser report, Web Vitals trace or screenshot set has been run in this environment. All numerical targets remain **not measured**, not passed.

## Before closing the performance gate

Run Lighthouse at 320/768/1440 and the requested six representative page classes. Record device, connection throttle, browser, commit, scores, LCP/CLS/INP, transfer sizes and fixes in `docs/qa.md`.


## Universal hero image delivery and institutional motion — 31 December 2026

### Image loading path
- Homepage slideshow and shared interior PageHeader images now use the same-origin Netlify Image CDN endpoint, `/.netlify/images`, with responsive candidates at 480, 768, 1024 and 1440 CSS-pixel widths, quality 76 and `sizes="100vw"`.
- Remote source hosts are explicitly allow-listed in `netlify.toml` for the Wikimedia thumbnail and upload hosts.
- Netlify Image CDN can transform the original into an appropriately sized modern image and cache the transformation at the edge. It still has to fetch and transform a source on a cold cache; "instant" is not a defensible guarantee on a first visit, slow network, unavailable source host or cache miss. Repeat requests benefit from the cached transform.
- The initial homepage image is preloaded in `index.html` before React hydration, with responsive preload candidates and high priority. Active and next slideshow images are eagerly requested; the next slide is preloaded/decoded before the active index changes.
- If a transformed request fails, the browser retries the approved original source once. If both requests fail, the carousel marks that slide failed and selects the next available approved slide instead of forcing a blank/black frame.
- The shared route PageHeader now sets explicit absolute positioning and full-width/full-height dimensions on the image wrapper and image. It uses responsive transformed sources, eager/high-priority loading and a failure fallback. A prior source URL pointing to a multi-megabyte full original was replaced with a 1280px thumbnail before transformation.

### Slideshow visual stability
- Removed an obsolete ten-image CSS pseudo-element slideshow that did not match the current seven-slide React data. Desktop CSS had hidden the real image elements while showing the obsolete CSS background; mobile disabled that background, making the external image fetch the sole visible layer.
- The real React image element is now the only hero photo layer at every viewport width. A deep-blue gradient remains behind it while a source loads.
- Mobile removes parallax transforms, uses a shorter fade and a lighter image overlay. The outgoing slide stays visible until the next approved image has loaded and decoded.
- The same-origin CDN helper and fallback behaviour are covered by unit tests, and the Netlify build now invokes `npm test` before Vite build/prerender.

### Presidential-style motion
- Added IntersectionObserver-based reveal motion for homepage sections/cards and route content. It uses restrained opacity, vertical-settle and subtle blur transitions rather than exaggerated parallax or continuous motion.
- Added staged homepage headline/copy entrance, a short menu/sheet settle, and restrained hover elevation on cards and featured links.
- All enhancements are progressive: content remains visible without IntersectionObserver. Native reduced-motion and the site's global pause-motion preference disable the transitions/animations.
 
### Measurement and limits
- Edge transform output, browser network waterfall, cold-cache and warm-cache timings, LCP, image transfer sizes, Lighthouse, mobile network throttling and actual device rendering have not yet been measured in this source-editing environment.
- A successful Netlify test/build/deploy confirms test/build/prerender/publish, not external source availability or real-world perceived load time. Record those measurements separately; do not mark the mobile image issue fully verified until phone/tablet browser checks are completed.


## Build gate investigation — 31 December 2026

A Netlify preview using `npm test && npm run build` failed during the build stage with a non-zero exit code (2). The GitHub check only exposed the generic "Build script returned non-zero exit code" status; the connected Netlify tool did not expose the detailed build output, and the Netlify Agent Runner is unavailable for this account. The build command was returned to `npm run build` to isolate the app build and image pipeline. That deployment reached ready. This means Vite build/prerender passed; it does **not** establish that Vitest passed. Keep unit tests marked not run/unverified until run output is available.

## Homepage slideshow source correction — 31 December 2026

- Production edge request logs showed HTTP 400 responses for all attempted homepage image CDN transformations. The application requested 1600px Wikimedia thumbnail paths, but the current Commons file pages list 1280px as the available large thumbnail size for these source files.
- Replaced the unavailable paths with 1280px thumbnails and normalized all thumbnail hosts. The first-slide HTML preload now requests the valid 1280px image directly; React continues to use responsive Netlify Image CDN candidates with the source URL as a fallback.
- Removed the exact-seven slideshow gate so an incomplete list of approved photographs cannot remove the entire homepage hero.
- The smaller available source dimensions should reduce initial image transfer, but successful transformed responses, bytes transferred, LCP, cache performance and mobile rendering must be rechecked after deployment. No performance target is marked passed by this source correction alone.
