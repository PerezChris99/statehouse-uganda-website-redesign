# Problems and audit log

Findings are kept open until the fix is in the branch and the required re-audit evidence exists. A test that could not run is not treated as a pass.

## APP-001 — Initial application used the wrong frontend stack
- **Priority:** P0
- **Root cause:** The first delivered prototype was static HTML/CSS/JavaScript rather than React/Vite/JSX.
- **Fix:** Replaced the application with React 18, Vite, JSX, React Router 6, Zustand, i18next and layered CSS. Superseded static page files were removed.
- **Re-audit:** The required source files are present on `perez`. Full npm build, tests and browser verification remain not run. Keep a P0 release gate open until the application builds and renders.

## APP-002 — Generic route renderer did not satisfy page-specific templates
- **Priority:** P1
- **Root cause:** Initial route implementation rendered most routes through a generic placeholder.
- **Fix:** Added route kinds, shared PageHeader, contact/protocol, legal, Government hub, State House overview, initiative/priority lists, sitemap, search, article/category/gallery/profile/bill/initiative templates and Cabinet/Bills tables.
- **Re-audit:** Source-level route/template coverage exists. Real fixture data, visual review and direct browser journeys remain not run; official records remain empty pending approval.

## APP-003 — Complete legacy URL/redirect inventory is absent
- **Priority:** P1
- **Root cause:** No complete WordPress sitemap, posts/pages/categories/tags/attachments export was supplied.
- **Fix:** Added the new route catalogue, dynamic placeholder routes and a documented redirect migration process.
- **Re-audit:** New route patterns are represented. Old-to-new 301 mappings cannot be completed without the export. Open.

## APP-004 — Official identity and photo permissions are absent
- **Priority:** P1
- **Root cause:** No exact official Coat of Arms/State House identity files or written PPU/State House media permissions were provided.
- **Fix:** Use text-only concept masthead and abstract decoration; photos are not substituted with stock or synthetic human images. Hero only renders five rights-approved images.
- **Re-audit:** No official or AI-generated people imagery in source. Five-image hero remains unavailable until official assets, credits and approvals are provided. Open.

## APP-005 — Source-verified official content package is incomplete
- **Priority:** P1
- **Root cause:** Current official biographies, Cabinet list, Administration units, bill index, media archive and initiative data are not present in the repository.
- **Fix:** Empty verified-only states, source-required templates and API fixture contracts; stale demographic figures omitted.
- **Re-audit:** No fabricated people, Cabinet, bill, speech or current statistics fixtures. Official content owner review remains open.

## APP-006 — Mock API coverage and safety needed completion
- **Priority:** P1
- **Root cause:** Initial FastAPI implementation exposed only a subset of requested endpoints and had inconsistent error contracts.
- **Fix:** Added collection/detail endpoints, source/lastUpdated/isDemo envelopes, CORS allow-list, security headers, HTTP error and validation envelopes, disabled POST endpoints and process-local rate limiting.
- **Re-audit:** Eight pytest tests passed in a temporary local test project reconstructed from the committed API source. The limiter is per process; use upstream edge limiting for multi-worker deployment. Open until a real dependency environment runs the committed tests.

## APP-007 — Netlify static deployment configuration was absent
- **Priority:** P1
- **Root cause:** No Vite publish config, pre-render, headers or dynamic route output.
- **Fix:** Added Netlify build/publish config, route pre-render script, 404 output, dynamic placeholders, redirects, security headers, CSP hashes and SEO metadata.
- **Re-audit:** Source/configuration inspection only. Netlify build logs, deploy preview, response headers and route refresh remain not run. Open.

## APP-008 — Luganda and Kiswahili were only partially translated
- **Priority:** P1
- **Root cause:** Initial i18next resources covered only a small set of shell labels.
- **Fix:** Added explicit translation-pending messages and disabled silent fallback claims.
- **Re-audit:** UI labels exist. Full translation and native-language review for every route remain open.

## APP-009 — Accessibility, performance and browser acceptance were not run
- **Priority:** P0
- **Root cause:** GitHub clone and npm registry access failed from the execution environment; no installed frontend dependency/browser runtime was available.
- **Fix:** Implemented keyboard-aware navigation/dialogs, focus restoration, skip link, accessibility preferences, reduced-motion, forced-colours, semantic landmarks and accessible table/media templates.
- **Re-audit:** Source review only. npm build/test/lint, axe, keyboard, screen reader, contrast, Lighthouse, Web Vitals and screenshots remain not run. Keep P0 gate open.

## APP-010 — Official structured data could imply government affiliation
- **Priority:** P1
- **Root cause:** The supplied block requested `GovernmentOrganization` schema, but this repository is explicitly an independent concept.
- **Decision/fix:** Generate only `WebSite` and `WebPage` schema identifying the independent concept. Do not claim to be a GovernmentOrganization or the official State House website.
- **Re-audit:** Pre-render script hashes the JSON-LD script for CSP. Build output verification remains not run.


## APP-011 — Desktop header retained a darker navigation panel
- **Priority:** P1
- **Root cause:** The header was made of multiple independently styled surfaces. Previous fixes set the outer .site-header background but left one or more inner navigation layers, controls or pseudo-elements with their own background/filter/border treatment.
- **Fix:** Added a final high-specificity desktop rule that gives the site header one institutional-blue background and makes the masthead, navigation, inner row, wordmark container, navigation items and search control transparent. Removed decorative pseudo-elements and borders that could create visible seams.
- **Re-audit:** Source-level CSS override is present. Desktop screenshot inspection and computed-style confirmation remain required.

## APP-012 — Mobile slideshow could expose a dark frame between photographs
- **Priority:** P1
- **Root cause:** The slideshow changed active index on a wall-clock boundary without checking whether the incoming photograph had loaded or decoded. The incoming slide was lazy-loaded, while the slide transition was longer than the available image-ready window. The homepage base background was near-black.
- **Fix:** Preload the target slide, wait for its load/decode result, keep the outgoing slide displayed during download, record failures and fall forward to another approved slide if the active source fails. Use eager requests for the active/next pair, smaller 1600px thumbnail URLs, a visible deep-blue fallback, a shorter mobile crossfade and no mobile parallax transform.
- **Re-audit:** Regression tests were added for delayed image loading and retaining the current slide. Tests have not been executed in this editing environment; mobile network throttling/device testing remains open.

## APP-013 — Page headers reused generic section photography
- **Priority:** P2
- **Root cause:** Header imagery was selected from a section-name index rather than the actual route. Multiple routes in the same section reused one generic photo.
- **Fix:** Added a route-aware page hero image catalogue with contextual photographs and per-image alt text, source links, photographer/publisher credits and licence metadata. Most-specific route matching takes precedence over section fallback.
- **Re-audit:** Main route families now have contextual photographs. Some closely related detail routes share the same subject, and the available image set does not provide a separate asset for every generated URL. Verify every image and its rights before public or official use.


## APP-014 — Hero image layer mismatch and mobile black/glitch state
- **Priority:** P1
- **Root cause:** A legacy ten-photo CSS pseudo-element layer conflicted with the current seven-photo React slideshow. Desktop hid the true React image elements and depended on the obsolete CSS backgrounds; mobile explicitly disabled the pseudo-background and depended on third-party remote image loading. When those requests were slow or failed, the dark hero background was exposed. The shared interior page-header photo wrapper also lacked absolute full-size positioning.
- **Fix:** Remove the stale pseudo-background and image-hiding rule; use one real responsive React image layer; set a blue fallback; make page-header image wrappers absolute/full size; add optimized responsive CDN paths, first-slide HTML preload, eager/high-priority requests, decode-before-transition and one-time original-source fallbacks. Reduce mobile overlays and disable slideshow parallax on mobile.
- **Re-audit:** Source changes and regression tests are present. Netlify image CDN allow-list, preview tests and production deployment must pass. Cold/warm mobile network timing, screenshot review and real-device visual testing remain open until separately measured.

## APP-015 — Hero photography was not using responsive edge delivery
- **Priority:** P1
- **Root cause:** Homepage and interior hero images were requested from Wikimedia URLs directly, without responsive srcset, high-priority page-specific loading, HTML preload for the initial slide or edge transformation/caching. One page header used a full original image.
- **Fix:** Add the shared `optimizedHeroImage.js` helper, Netlify remote image configuration, 480/768/1024/1440 width candidates, 76 quality transforms, first-slide responsive preload and original-source fallback. Use a thumbnail source for the heavy coffee-farmer page hero.
- **Re-audit:** Netlify production build with image transformation config must succeed; verify transformed image response formats, cold/warm cache behaviour, bytes transferred and phone LCP. Do not describe all images as instant before these measurements.

## APP-016 — Institutional pages felt static
- **Priority:** P2
- **Root cause:** Most route content used static presentation with few purposeful transitions.
- **Fix:** Add progressive IntersectionObserver reveals, staged homepage hero text entrance, dropdown/More-sheet settling, and restrained hover elevation on cards and featured links. Respect the OS reduced-motion setting and global motion pause.
- **Re-audit:** Source and CSS reduced-motion guards are present; keyboard navigation, screen reader, reduced-motion and device visual review remain open.

## APP-017 — Homepage slideshow images disappeared after the image-delivery change

- **Priority:** P1
- **Root cause:** The seven hero records requested Wikimedia `1600px-…` thumbnail paths. Current Commons file pages list 1280px as the available large thumbnail for these images; the 1600px variants were unavailable. Live Netlify edge logs showed the corresponding `/.netlify/images` requests returning HTTP 400. The one-time direct-source fallback reused the same unavailable thumbnail URL, so it could not recover the photograph. In addition, the carousel returned `null` unless exactly seven slides passed validation, allowing one missing or unapproved record to hide the entire slideshow.
- **Fix:** Updated all seven image URLs to Commons 1280px thumbnail paths, moved the three `upload.wikimedia.org` thumbnail hosts to the current `thumb.wikimedia.org` thumbnail host, corrected the width/height metadata, and changed the HTML preload to the valid first thumbnail. Removed the exact-seven render requirement so all remaining approved slides can still render and cycle.
- **Re-audit:** Production edge logs confirmed the 400 responses before the correction. Regression tests now cover the 1280px URLs and partial approved slide sets. A fresh deploy and post-deploy CDN response check are still required; browser screenshot and mobile visual inspection remain outstanding.


## APP-018 — Mobile navigation dock disappeared and mobile hero depth effect was disabled

- **Priority:** P1
- **Root cause:** The previous flush-to-edge CSS override changed `.mobile-tabbar` from `position: fixed` to `position: relative`. That removed viewport anchoring and caused the dock to flow inside its fixed wrapper instead of staying at the bottom edge. The navigation was also rendered inside the sticky, blurred site header, which made viewport positioning more fragile across mobile browsers. Separately, the existing mobile image rules explicitly removed image transforms and animations, so the hero parallax was not available on touch-sized viewports.
- **Fix:** Restored the dock as a fixed, full-width bottom bar with safe-area padding inside the bar, retained page clearance beneath content, and moved the mobile navigation into a portal attached to `document.body` so it is not constrained by the header's stacking/containing context. Added scroll-linked image translation on mobile using requestAnimationFrame, bounded to a small offset and disabled when the global motion pause or OS reduced-motion preference is active.
- **Re-audit:** Source-level structure and CSS selector precedence reviewed. Netlify preview build, iOS Safari/Android Chrome viewport checks, touch interaction, and reduced-motion validation remain required before marking device verification complete.


## APP-019 — Desktop homepage hero parallax was not active

- **Priority:** P2
- **Root cause:** The scroll-linked implementation was gated to viewports at or below 900px and wrote a mobile-only CSS variable. Desktop hero images had only a slow zoom on slide activation; they did not respond to page scrolling. The existing CSS scroll-timeline rules target editorial image classes, not the homepage carousel image class.
- **Fix:** Generalized the requestAnimationFrame scroll handler to all viewport widths. Desktop uses an 88px displacement cap and slightly higher sensitivity; mobile retains its 54px cap. Both use the same hero parallax variable and an oversized image crop to avoid exposing edges. Global motion pause and OS reduced-motion remain respected.
- **Re-audit:** Added a regression test for desktop scroll updates and displacement bounds. Build/automated test execution and visual checks at desktop sizes remain required before closing.


## APP-020 — Primary overview tiles became long single-column cards on mobile

- **Priority:** P1
- **Root cause:** The final `premium-refinement.css` mobile query explicitly changed the Presidency, State House, Administration and related record grids to one column at widths up to 760px. This overrode the earlier two-column tablet rules. Additional shared grid rules also collapsed at 620px and 580px.
- **Fix:** Added a final responsive override layer. Institutional overview and suitable feature/card grids now remain two-up from 341px through 760px, with one-column fallback at 340px and below. Long-form content, FAQs, legal pages, timelines and sitemap layouts remain intentionally stacked. Table wrappers retain contained horizontal scrolling.
- **Re-audit:** Added a Playwright route-wide viewport matrix covering all static route definitions, representative parameter routes and 320/360/375/390/430/768/820/1024/1280/1440px widths. The test suite and local lint/build commands have not been executed in this editing session; preview build and browser-matrix results must be recorded before claiming full device verification.


## APP-021 — Homepage slideshow advanced too quickly after reload or resume
- **Priority:** P2
- **Root cause:** The carousel used a persisted wall-clock anchor and polled it every 500ms. On a fresh visit or after a long pause, it could jump to the slide position implied by elapsed time instead of giving the first displayed photograph a full five-second dwell.
- **Fix:** Removed the persisted cycle anchor and polling interval. A per-slide 5,000ms timeout now controls every transition, pauses while the user is interacting or the page is hidden, and restarts a full five seconds when resumed. The next image remains preloaded; source failures still advance to another available approved slide.
- **Controls:** The hero slideshow renders no manual fast-skip button, slide dots or counter.
- **Re-audit:** Regression tests now verify that the first slide remains visible through 4,999ms, advances at 5,000ms, starts from the first slide after reload and exposes no manual skip controls. Test execution and real-browser timing verification remain open.


## APP-022 — Intermittent browser refresh failure and inconsistent route URLs

- **Priority:** P2
- **Reported:** 31 December 2026
- **Symptom:** A refresh or hard refresh may briefly show the browser's “This site can't be reached” page before the site subsequently loads.

### Diagnosis

The production host was checked over the preceding three-hour edge-observability window (31 December 2026, approximately 14:01–15:01 UTC). Netlify recorded 126 HTTP 200 responses, 22 HTTP 304 responses, 27 HTTP 404 responses and four HTTP 301 responses. No HTTP 5xx responses were recorded. The sampled 404s were exposure-probe requests for paths such as `/.env`, `/.env.local`, `/.env.production`, `/.git/config`, `/config.js`, `/env.js` and `/env-config.js`, plus a deliberate non-existent-route check; they were not failures of real application pages.

The production homepage, State House overview/history and Cabinet page all returned HTTP 200 when requested at their canonical trailing-slash paths. The Cabinet path without its trailing slash returned a Netlify HTTP 301 to the trailing-slash URL. This is Netlify Pretty URLs behaviour for directory-backed prerendered pages. The production TLS certificate validation also passed and returned HTTP 200.

The source of the avoidable redirect was inconsistent URL format: React Router links and route definitions use paths without a trailing slash, while Netlify serves the generated `<route>/index.html` pages at slash-terminated URLs. On a hard refresh, the directory request is normalized by Netlify before the page is served. This adds an unnecessary network hop, but an HTTP 301 by itself does **not** explain a browser-level “site can't be reached” interstitial. A DNS, TCP, TLS or local-network interruption can occur before a request reaches Netlify and therefore would not appear as a 5xx in the site's edge logs. No such browser-side failure was independently reproduced from the available remote checks; the precise Chrome `ERR_*` code and the user's resolver/network remain unknown.

### Implemented correction

- Added a central React Router location normalizer in `src/App.jsx`. Every non-root client-side route is changed to the slash-terminated canonical path using `navigate(..., { replace: true })`.
- The normalizer preserves the query string, fragment and navigation state. It uses history replacement rather than adding an extra Back-button entry.
- The homepage root `/` is left unchanged.
- Added application-shell regression tests for canonical nested paths, query/fragment preservation and the unchanged homepage root in `tests/home.test.jsx`.

This ensures normal in-app navigation settles on the same URL format Netlify serves directly, so subsequent refreshes of those internally visited pages do not need the directory-slash redirect. A first visit from an external non-canonical URL may still receive Netlify's standard 301 before the application runs.

### Verification and limits

- **Confirmed on production before this fix:** HTTPS reachable; certificate valid; homepage and representative canonical routes returned 200; the non-canonical Cabinet route returned 301 then its canonical URL returned 200; no 5xx responses in the sampled edge window.
- **Authored:** regression tests for slash normalization and query/hash preservation. The GitHub-connected editing session does not provide a local Node runtime, so Vitest has not been executed here.
- **Netlify preview:** Corrected preview deployment `6b366f43169e0608f6c7bf51` reached **ready** for commit `1948263de6220a1ce73530fa34c93c08b9f33bc6`. It generated 54 pages and processed five redirects and six header rules without errors.
- **Direct route checks:** The preview homepage, `/the-state-house/`, `/the-state-house/history/`, `/the-government/cabinet/` and `/contact-us/` returned HTTP 200. The non-canonical `/the-state-house/history` returned the expected Netlify 301 to `/the-state-house/history/`. These checks verify static route availability, not client-side navigation behaviour.
- **Tests:** Regression tests for canonical nested paths, query/hash preservation and unchanged `/` are present. Vitest has not been executed in this GitHub-connected session. No browser-level click-then-hard-refresh test was available.
- **Important limitation:** If Chrome still displays “This site can't be reached” after the route-normalization deployment, capture the exact browser error code (for example, `ERR_NAME_NOT_RESOLVED`, `ERR_CONNECTION_TIMED_OUT` or `ERR_SSL_PROTOCOL_ERROR`). Those indicate different DNS/network/TLS failure layers and cannot be fixed by React route code alone. The present server evidence does not establish an origin outage.


### Build correction during APP-022 implementation

The first PR #38 preview attempt exited during Vite build with code 2. Source inspection found the path-normalizer expression had an incorrectly escaped regular-expression literal, which made the JSX module fail to parse. Replaced the expression with a direct `pathname.endsWith("/")` check and string append. The corrected PR preview subsequently reached ready. The original failed preview is retained in the incident record and is not counted as passing verification.


### Final production verification — 31 December 2026

- PR #38 was merged as `b61325972903da8dc961562153457c1efef0f3c6`; Netlify production deploy `6b366f934d7763fcd795b5db` reached **ready**.
- Live production checks returned HTTP 200 for `/`, `/the-state-house/history/`, `/the-government/cabinet/` and `/contact-us/`.
- A direct request to `/the-state-house/history` without the slash still returns Netlify's standard 301 to the slash-terminated page. This is expected for an external/direct non-canonical URL; React Router now normalizes in-app navigation to the slash-terminated version before the visitor refreshes.
- The preview and production static routes are reachable. No browser automation or real-device hard-refresh was executed, and the test suite remains unrun. The original intermittent Chrome network error is therefore not proven resolved at the user's device/network layer.
