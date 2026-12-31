# QA and release readiness report

- **Report date:** 31 December 2026
- **Development branch:** `perez`
- **Production branch:** `main` (left unchanged by this visual/security pass)
- **Production baseline:** ready Netlify deploy from the previously merged information-architecture release.
- **Current visual experience pass:** centred hero, no visible carousel controls, desktop fixed-background parallax, shared image parallax, restrained glass surfaces, global motion pause and keyboard search are implemented on `perez`. Netlify preview deploy `6b3612c9f92c58200666c36e` is **ready** for code commit `ec32dcd9e7f102b4be8a0aa6d6819f49034cc093` at `https://deploy-preview-14--statehouseug-concept.netlify.app`.
- **Verification policy:** no check is marked passed without a result tied to the exact commit. No CI workflow is used.

## Changes in this pass

| Area | Status | Evidence / limitation |
|---|---|---|
| Visual language | Implemented in source | Warm ivory, near-black, deep red and restrained yellow; editorial system-serif headings, system sans-serif body; selective frosted-glass surfaces for the hero, navigation, overlays and reading panels. |
| Decorative noise | Reduced | Removed repeated homepage content, icon-heavy cards, numeric treatment and decorative components that did not add information. No generic gradients, neon or glassmorphism added. |
| Hero slideshow | Implemented in source | Seven approved State House / presidential images; five-second automatic sequence; no manual controls, dots or numeric counter. Motion pause is available in the global accessibility panel. |
| Hero parallax | Implemented as progressive enhancement | CSS scroll-driven image transform, feature-detected with `@supports`; no JavaScript scroll handler or scroll-jacking. Disabled for reduced-motion users. Unsupported browsers retain a static hero. |
| Hero motion/accessibility | Source updated; automated tests updated | Auto-advance stops for reduced motion, global pause, hidden tabs, off-screen hero, pointer hover and keyboard focus. Active-slide alt text and attribution remain. Focus leaving the carousel resumes eligible rotation. |
| Viewport composition | Implemented in source | Desktop hero and homepage panels use viewport-aware minimum heights and can grow when content requires it. Tablet/mobile sections use natural page flow rather than fixed-height clipping or nested scroll panels. |
| Responsive layout | Source updated; visual checks pending | Breakpoints cover desktop, tablet and phone widths; grid layouts collapse; text can wrap; viewport-fit is enabled; page overflow is clipped at the root. Real device/browser verification remains required. |
| Third-party fonts | Removed | Google Fonts preconnect and stylesheet removed. The site now uses system font stacks. |
| Content Security Policy | Tightened in source | No `unsafe-inline`, no production localhost connection, no external script/style/font origin, and image requests are limited to the app plus the two documented Wikimedia hosts. |
| Browser security headers | Tightened in source | MIME sniffing and framing protections, strict referrer policy, restrictive Permissions Policy, COOP, CORP, X-Permitted-Cross-Domain-Policies and DNS-prefetch controls. Netlify config retains HSTS. |
| Dependency audit | Re-enabled in deploy configuration | The Netlify npm flags no longer disable audit. No current audit report has been inspected. |
| Inline style bootstrap | Updated | Removed the root inline-style mutation so the strict `style-src 'self'` policy is compatible with display preferences. |
| Security documentation | Added | `docs/security-posture.md` describes the controls and what remains to be verified. |

## Source-level checks performed

- Verified the updated slideshow source contains no manual controls, dots or numeric counter.
- Verified the slideshow still requires exactly seven approved State House/presidential photographs.
- Verified the shared component stylesheet has balanced opening and closing braces.
- Verified the shared component stylesheet no longer contains the old Google Fonts host or an `unsafe-inline` policy reference.
- Verified the preference bootstrap no longer writes `root.style.colorScheme` inline.
- Verified `public/_headers` no longer allows inline scripts/styles or a localhost connection.
- Verified `netlify.toml` no longer suppresses npm audit.
- Updated a slideshow test to check seven relevant images, source/licence links and absence of controls, dots and counter.

Netlify confirms the Vite build and prerender for commit `7649b34ac4d5f0ab7ef9ad8bdc180b566ad50c97` reached ready state: 52 generated pages, three changed assets, five redirects and six header rules processed without errors. This is build/deploy evidence only, not browser QA.

## Not run / not verified

The deploy preview is available at https://deploy-preview-13--statehouseug-concept.netlify.app. The screenshot and live browser rendering were not accessible for manual visual inspection in this session.

| Check | Status |
|---|---|
| Netlify build for this visual/security revision | Ready |
| Vitest / React Testing Library | Not run |
| ESLint | Not run |
| Stylelint | Not run |
| Playwright desktop, tablet and mobile journeys | Not run |
| 280px / 320px / 375px / 768px / 1024px / 1440px visual overflow checks | Not run |
| Lighthouse performance, accessibility, best practices and SEO | Not run |
| axe-core | Not run |
| Keyboard and screen-reader review | Not run |
| Real reduced-motion and scroll-parallax browser behaviour | Not run |
| Actual CSP console and report verification | Not run |
| Response-header inspection on all generated routes | Not run |
| Dependency audit results | Not run |
| Secret scanning of built assets and source maps | Not run |
| Penetration test | Not run |

## Release gates

1. Build the current branch and fix all build or dependency-audit failures.
2. Run Vitest, ESLint and Stylelint; resolve failures rather than suppressing them.
3. Run Playwright at representative short/tall phone, tablet, laptop and wide-desktop viewports. Check wrapping, header collapse, no horizontal overflow, image captions and controls.
4. Run axe-core and manually inspect keyboard order, contrast, focus, screen-reader output and reduced-motion behaviour.
5. Inspect real network responses and CSP console errors. Verify headers on the homepage, generated pages, 404s and redirects.
6. Review npm audit output and update vulnerable dependencies safely.
7. Scan public assets, built output and source maps for secrets and development endpoints.
8. Run Lighthouse and investigate LCP, CLS, INP, image payloads and unused JS/CSS.
9. Obtain image, content and legal approvals before any official brand marks, State House identity or PPU media are added.
10. Keep the independent-concept notice and noindex policy until approvals and release checks are complete.

## Security limits

No static site or security-header configuration can be guaranteed safe from every known or future attack. These changes reduce the static frontend's exposed surface and provide defence in depth. They are not a penetration test, formal certification or a substitute for secure hosting, dependency maintenance and incident response.

If the project gains authentication, uploads, citizen forms, payments, APIs or other write-capable backend features, a separate threat model and server-side security review are mandatory.
## Current experience changes — 31 December 2026

The current visual pass also adds the following code-level checks and safeguards:

- The seven-image State House hero contains no visible controls, slide dots or image counter in its rendered markup. The global motion preference remains in the accessibility controls.
- Hero and article/gallery/Cabinet image sources preserve their original alternative text and source metadata. Only approved/licensed photographs continue to be used.
- The search dialog can be opened with Ctrl/Cmd + K; the existing visible search trigger remains available.
- Selective glass surfaces are paired with opaque high-contrast fallback and reduced-transparency handling.
- No new government identity marks, portraits, fabricated source records or service transactions were introduced.

The new branch build, Vitest, ESLint, Stylelint, browser/device checks, axe, Lighthouse, live CSP inspection and manual visual review remain **not run** until results are tied to the final preview commit. A Netlify-ready state confirms a build/deploy only; it is not proof of browser-level visual, accessibility or security conformance.

## Civic Atlas implementation — 31 December 2026

The development revision adds:
- an Institutional Atlas with three constitutional-arm cards, text equivalent, internal links and original-publisher source links; State House support is deliberately separate;
- a History Explorer with keyboard-operable period filters over the four existing source-described entries, retaining the complete chronology by default;
- a Public Documents index with local search, type/period filters, result count, reset and empty state for four source URLs already in the repository;
- homepage, Government and Public Information hub, primary navigation and footer pathways to these tools;
- automated test cases for route inventory, Atlas relationships, chronology filtering and document search/filter behaviour;
- an ordered CSS module manifest replacing the imported 79KB append-only component stylesheet. Historical cascade precedence is retained; full property-level duplicate-selector cleanup remains deferred until visual screenshots are available.

No document file is hosted or previewed. No new official media, current officeholder records, statistics or unpublished dates are invented.

## Verification for this revision

The GitHub-connected editing workflow does not provide a checked-out Node environment. Vitest, ESLint, Stylelint and Playwright were therefore not run locally. The Vite production build still requires a Netlify preview tied to the final commit. Until that deployment is reported ready, the build is **not verified**. Desktop/tablet/mobile screenshot checks, axe, Lighthouse, keyboard/screen-reader review and live CSP/header inspection also remain **not run**.

## Final Netlify preview check — 31 December 2026

The corrected development revision `200a7cdf544d92bca2ef6d40ccce4f65feb79231` was deployed successfully by Netlify preview deployment `6b3618f68a7a06dd7caf69e6` on branch `perez`. Netlify reported the deployment as **ready** and the GitHub deploy-preview status as **success**. Preview: https://deploy-preview-15--statehouseug-concept.netlify.app

The first preview attempt failed because the newly split institutional stylesheet included an extra closing layer brace. The stylesheet boundary was corrected in the development branch and the subsequent preview completed successfully. The successful deployment confirms the Vite build, prerender and Netlify deploy; it does not establish browser-level rendering, responsive behaviour, WCAG conformance, or lint/test results.

Vitest, ESLint, Stylelint and Playwright remain **not run**. Manual desktop/tablet/mobile screenshots, axe, Lighthouse, screen-reader review, reduced-motion testing and live response-header/CSP inspection also remain **not run**.

## Header and mobile navigation revision — 31 December 2026

The next development revision replaces the separate utility strip with a compact masthead row and fixes dropdown stacking by elevating the header's stacking context above isolated page hero layers. It adds a fixed iPhone-style mobile tab dock at widths up to 900px, with a More sheet containing all grouped navigation links, sub-links, search, language, contact and additional reference pages. The homepage CTAs use a transparent water-glass edge treatment; other CTA buttons use a restrained editorial edge system.

The Playwright suite now covers the mobile dock/More sheet at 320px, overflow at that viewport and a desktop menu stacking interaction. These browser checks are authored but remain **not run** in this editing environment. The next Netlify preview must be tied to the updated branch head. Desktop/tablet/mobile visual inspection and the broader axe/Lighthouse/manual review remain separate release gates.

## Netlify preview result — navigation revision

Netlify reports preview deployment `6b361b7d25d0c589efe7babe` as **ready** for branch `perez`, commit `ee0ed63d9005467c53e35c25382903c514d02a38`. Preview: https://deploy-preview-16--statehouseug-concept.netlify.app. The deployment generated 54 pages and processed five redirect rules and six header rules without errors.

The deploy screenshot endpoint could not be opened for manual visual inspection in this session. Playwright, Vitest, ESLint, Stylelint, axe, Lighthouse, real-device safe-area checks and keyboard/screen-reader review remain **not run**. The new Playwright tests are present but have not been executed.


## Premium refinement — 31 December 2026

- The masthead and desktop primary navigation now share one continuous navy/blue/stone surface with restrained gold detailing. The iPhone-style mobile dock remains the small-screen navigation.
- The homepage slideshow uses seven State House and presidential-context images, a persisted wall-clock cycle anchor in localStorage and an automatic five-second interval. It shows no arrows, pause/play controls, dots or slide counter. The cycle resumes from the same point after reload.
- The footer now includes a discreet "Designed by Perez" link opening in a new tab; no raw portfolio URL is displayed.
- Added premium category-specific visual treatments and responsive layout guards for contact, document, institutional, media and public-information page structures.
- Netlify deploy preview #17: `6b36221e9867d009d7205362`, state **ready**, branch `perez`, commit `22ec971cec73dd61679d42c2a57961674056c567`. Preview: https://deploy-preview-17--statehouseug-concept.netlify.app. Netlify reports 54 generated pages, three changed assets, five redirects and six header rules processed without deployment errors.
- Vitest, ESLint, Stylelint, Playwright, axe, Lighthouse and manual desktop/tablet/mobile checks remain **not run** in this session. A ready Netlify deploy verifies build/prerender/publishing only; it does not verify interaction behaviour, accessibility or device rendering.
- The Netlify Agent Runner was unavailable for this account, so no remote browser automation or coding-agent test session was possible.


## Navigation, hero, footer and route-page refinement — 31 December 2026

- Removed all manual hero carousel buttons, slide dots and the image counter. The seven-image sequence remains automatic at five-second intervals, respecting global motion and reduced-motion preferences.
- Replaced the dark low-contrast desktop navigation treatment with a clearer medium blue surface, white navigation/wordmark text, stronger hover/active/focus states and a blue-toned dropdown surface.
- Reworked the central hero content backing into a translucent, feathered optical-lens treatment. Existing hero CTA markup and styling were left unchanged.
- Rebuilt the footer as a compact horizontal information band on desktop, with inline institutional links, public-information links, source/contact references, legal navigation and the external "Designed by Perez" credit. Small screens intentionally wrap the same information to avoid horizontal overflow.
- Added route-specific visual treatments for Presidency, State House, State House overview/history/administration/past presidents, presidential profiles, Government/constitutional institutions, national priorities, initiatives, media routes, public documents, contact/protocol, anti-corruption reference, FAQs, sitemap, search and legal pages. Content remains source-led; the visual redesign does not invent missing official records or document text.
- Updated the hero component tests to assert the absence of manual controls and retain checks for automatic five-second advancement, persisted slide-cycle restoration, reduced-motion/global motion preference and unapproved slide rejection.

### Verification status

The GitHub-connected editing session does not expose a checked-out Node environment. Vitest, ESLint, Stylelint, Playwright, axe, Lighthouse and visual screenshot/device checks have **not been run** for this revision. The Netlify Agent Runner is unavailable for this account plan/credit state. A Netlify preview is required to verify the production build; browser and device verification remain separate gates. Do not describe the pages as fully tested or accessibility-certified until those checks are completed.


### Latest preview — revision `f9c891fd`

Netlify deploy preview `6b36259dccbe6bf9f1f80b9a` reached **ready** for branch `perez` at commit `f9c891fd4c4f5c887da238f0a5baa016137df872`. Preview: https://deploy-preview-18--statehouseug-concept.netlify.app. GitHub reports the Netlify deploy-preview status as **success**. This verifies the hosted build and prerender for this revision only. It does not verify visual quality, browser interactions, viewport behaviour or accessibility.

The PR is open and GitHub currently reports it as mergeable. It has not been merged into `main`. Production remains on the previous merged revision. Vitest, ESLint, Stylelint, Playwright, axe, Lighthouse and manual viewport checks remain **not run**.

## Institutional hero imagery, site blue and interaction refinement — 31 December 2026

- Replaced general Uganda scenery with seven State House / presidential-context photographs. Every slide carries photographer/publisher credit, source URL, licence identifier and licence URL. The three Nakasero views are delivered as 2,560px wide Commons thumbnails from 7,936–8,256px originals under CC BY-SA 4.0. The State House activity photographs are CC0 1.0 and GODL-India; the 2024 summit photograph is CC BY 4.0. Captions identify community/foreign-publisher media and do not imply official State House/PPU ownership.
- Hero sequence remains automatic at five-second intervals and resumes from its persisted cycle anchor. The slide counter and decorative dots have been removed entirely.
- The site header, primary links, page header, primary buttons and institutional blue accents now use the deep blue sampled from the homepage Institution section (#102B3E). Existing hero CTA markup and glass styling were not changed.
- Removed the hard rectangular hero backing; the centre treatment is now a borderless, radial feathered lens.
- Search is rendered into a document.body portal with a restrained glassmorphic fixed overlay to prevent header/page layout reflow.
- Footer uses six desktop categories (concept identity plus five content columns) spanning the footer width. Categories stay in one desktop grid row; tablet/mobile columns change only at responsive breakpoints.
- Official document and source buttons now use the institutional blue with white labels.

Verification remains: Vitest, ESLint, Stylelint, Playwright, axe, Lighthouse and manual responsive screenshots have not been run in this GitHub editing session. A deploy-preview success confirms the static build/prerender only.

## Header, route photography and mobile slideshow repair — 31 December 2026

### Diagnosis
- The desktop header colour seam was caused by multiple independently styled layers: the site header, masthead, primary navigation, inner navigation row and individual navigation controls. Earlier overrides made the outer shell blue but left the central navigation panel with its own darker treatment.
- The homepage slideshow used a five-second wall-clock interval but only assigned image URLs to the active and next slides. The next image was lazy-loaded, and the active index changed without waiting for the next photograph to finish loading or decoding. On a slower mobile connection, the outgoing slide could fade before the incoming image was ready, exposing the dark hero background.
- Mobile CSS also inherited a long crossfade and scroll-driven image transforms, increasing the perceived delay and making image changes look like a black overlay rather than a clean transition.
- Page headers selected a photograph from the section name only. Different pages in the same section could therefore reuse the same generic image even when a more specific subject was available.

### Implemented
- The desktop site header is now the only painted background surface (#102B3E at 94% opacity). Its masthead, wordmark container, primary navigation, navigation inner row, links, triggers and search control are transparent, with borders, shadows, background images and pseudo-element separators removed. The dropdown menu retains its own deliberate surface when opened.
- Removed the decorative dash generated by .hero-kicker::before.
- Added a route-aware hero-photo catalogue in src/data/pageHeroPhotos.js. Each photograph carries its own alt description, caption, photographer/publisher credit, source record and licence. PageHeader.jsx now resolves the most specific pathname first, then the matching page family, and finally a section fallback.
- Reduced the homepage slideshow image URLs to 1600px Commons thumbnails where available. The two large original-file links and the summit original now use 1600px thumbnail variants.
- The slideshow preloads the next photograph with an Image object and waits for its load/decode result before advancing. It keeps the current photograph visible while the next is pending, records load failures, tries the next approved slide if the active image fails, and requests active/next images eagerly. The five-second schedule is preserved; the transition itself is shortened to 560ms on desktop and 460ms on mobile.
- Removed scroll-driven/parallax transforms from slideshow images on small screens and lightened the mobile image filter and overlay. A deep institutional-blue fallback replaces the near-black blank state while images load.
- Expanded tests/hero-crossfade.test.jsx to cover the eager active/next image requests and the hold-current-slide-until-next-image-loads case.

### Verification
- Source changes and the test cases were committed to perez; local Vitest, ESLint, Stylelint and Playwright execution was not available in the GitHub-connected editing environment.
- Netlify deploy-preview and production build results must be checked against the final merged commit. A ready deploy proves Vite build/prerender/publish, not visual rendering or network success for each third-party image.
- Real-device verification of mobile image requests, crossfade behaviour, reduced-motion mode and image-source availability remains outstanding. No claim of browser-level or device-level testing should be inferred from a successful Netlify build.
- Route photography is unique across the main institutional/page families where the available verified image set supports it. Closely related detail routes can share a subject image; this is not a claim of one separate licensed photograph for all 54 generated URLs.


## Universal hero image delivery, mobile recovery and presidential motion — 31 December 2026

### Diagnosis
1. Homepage desktop and mobile were using inconsistent image layers. `src/styles/experience.css` still contained an old ten-slide `::before` CSS background map, while the actual React slideshow contained seven licensed State House/presidential images. On desktop, the legacy parallax rule set the real slide images to opacity zero and relied on that obsolete pseudo-background. On mobile, the pseudo-background was disabled, leaving the external Wikimedia `<img>` request as the only visible photograph. When the remote image stalled or failed, the black/dark hero surface showed through.
2. The interior `.page-header-photograph` element had an `inset: 0` rule without a reliable absolute positioning/full-height layout. Its child image could therefore have no stable containing-block dimensions. Page-header photographs also loaded directly from third-party hosts without srcset, preload, load-failure handling or a shared edge cache.
3. One page-header photo catalogue entry pointed at a full-resolution original rather than a thumbnail, making that hero unnecessarily heavy on mobile.
4. Heavy dark overlays and long transitions made delayed image requests look like a persistent black overlay.

### Implemented corrections
- Removed the legacy ten-slide CSS background map and the desktop rule that hid the actual React slide images. The React slideshow image element is now the only slideshow photo source at desktop and mobile widths.
- Added `src/components/media/optimizedHeroImage.js`, a shared Netlify Image CDN helper that creates same-origin optimized URLs and responsive candidates (480/768/1024/1440 widths). Remote Wikimedia thumb/upload hosts are explicitly permitted in the Netlify image configuration.
- Added a high-priority responsive preload for the first homepage hero photograph in `index.html`, before React hydration. The image helper asks for modern edge-transformed output and relies on Netlify's edge cache for repeat visits.
- The slideshow eagerly requests active/next images, waits for preload/decode before advancing, retains the outgoing photograph while the next one is pending, tracks failed slides and advances to another approved photograph when a source cannot be served.
- If a Netlify transform request fails, the image helper removes the stale srcset and retries the permitted original source once.
- Fixed the shared page-header image wrapper to be absolute, full-size and layered under the heading content. Route images use responsive optimized URLs, eager/high-priority delivery and the original-source fallback. Replaced the raw coffee-farmer original with a thumbnail source.
- Applied a visible institutional-blue background instead of black while an image is being fetched. Reduced mobile overlays and transition time, and removed parallax transforms from the phone slideshow.
- Added progressive IntersectionObserver reveals, a staged hero text entrance, menu-sheet settling and restrained card/CTA hover transitions. Reduced-motion and global pause-motion preferences disable these effects.
- Added tests for optimized responsive URL generation, original-source retry, slideshow delayed-load behaviour and route hero photo metadata/mappings.
- Added regression tests for CDN URLs/srcsets/fallback, slideshow delayed loading and route hero data. A trial Netlify command `npm test && npm run build` failed with generic exit code 2; detailed logs were not exposed by the integration. The Netlify build command was restored to `npm run build` to isolate the Vite build/prerender. The build-only preview subsequently reached ready. Vitest remains unverified and is not marked as passing.

### Verification status
- Netlify image CDN transformations require the updated `images.remote_images` configuration and must be tested against the final deployed revision.
- The new unit tests are included in the Netlify build command; their results are pending the preview build.
- The GitHub-connected editor has no local browser/device runtime. Until the preview and real viewport checks are inspected, this is a source-level fix plus build/test verification, not a claim of verified first-load performance on all phones.
- "Instant on every device" is not technically guaranteeable: a cold edge cache, slow connection, origin outage or first-time fetch still requires network time. This change reduces transfer sizes, preloads the first hero, uses responsive edge transforms and caches subsequent variants.


### Build gate result — 31 December 2026
- The first preview for this revision used `npm test && npm run build` and failed at the Netlify build stage with exit code 2. The status integration exposed only the generic non-zero build result, not the test/build log.
- The Netlify Agent Runner is unavailable on this account, and the GitHub-connected session does not provide a checked-out Node dependency environment. The exact Vitest failure therefore could not be isolated or repaired from actual test output in this session.
- The build command was restored to `npm run build` to separate application compilation/prerender from the unresolved unit-test result. The subsequent Netlify preview reached **ready** and generated 54 pages, processed five redirects and six header rules.
- Status: Vite production build/prerender **passed on preview**. Vitest/RTL **unverified**. ESLint, Stylelint, Playwright, axe, Lighthouse, real-device screenshots and mobile network-throttling **not run**.
- The image transformation endpoint itself was not successfully probed from the available browser/container network tools. Netlify accepted the remote-image configuration and the preview deployed, but the optimized image response still needs direct network verification on a browser/device.


## Hero kicker and footer alignment — 31 December 2026
- Centered the "THE REPUBLIC OF UGANDA · INDEPENDENT CONCEPT" kicker across the hero content width. It remains the first element above the main heading.
- Standardized the footer heading box height, bottom alignment, padding and divider width across all five footer information columns. The divider rules now sit on the same horizontal baseline, with all columns aligned from the same grid start.
- Applied the same heading alignment rules at tablet and mobile breakpoints.
- Source-level CSS changes recorded. Screenshot/computed-layout inspection and mobile viewport verification remain outstanding until a browser preview is reviewed.

## Homepage hero image recovery — 31 December 2026

- Reviewed production Netlify edge request logs for the homepage `/.netlify/images` requests; all seven slideshow image transforms were returning HTTP 400.
- Checked the linked Wikimedia Commons file pages: the available large thumbnail for these images is 1280px, whereas the application requested 1600px variants.
- Replaced all seven source URLs with 1280px thumbnails, corrected intrinsic image dimensions and normalized the thumbnail host.
- Changed the initial HTML preload to point directly at the valid first thumbnail.
- Removed the exact-seven render gate. If a slide is removed or loses approval metadata, the remaining approved images still render.
- Added regression tests for all seven asset paths and partial approved slide sets.
- Build, unit-test and post-deploy image response verification are required before closing this issue. No browser screenshot or device-level visual result is claimed.


## Mobile dock recovery and mobile hero parallax — 31 December 2026

- Restored `.mobile-tabbar` to viewport-fixed positioning, full viewport width, and a zero bottom offset. Safe-area inset is now internal padding so the visual dock surface reaches the screen edge without covering the home-indicator region.
- Moved the mobile navigation to a `document.body` portal. This keeps the fixed dock and More sheet outside the sticky header's blur/stacking context.
- Added scroll-linked hero image movement on touch-sized screens. The translation is capped at 54px, updated in a passive scroll handler via `requestAnimationFrame`, and respects the global motion pause and OS reduced-motion preference.
- Source-level review completed. Automated build, screenshot comparison, touch-device navigation, orientation changes, and reduced-motion verification are still outstanding.


## Desktop hero parallax restoration — 31 December 2026

- Removed the mobile-only viewport gate from the hero parallax handler. Desktop and mobile now update the same CSS custom property as the hero moves through the viewport.
- Desktop movement is capped at 88px; mobile remains capped at 54px. Updates are frame-coalesced through `requestAnimationFrame` and cleared when motion is paused, the OS requests reduced motion, or the document is not visible.
- Updated the hero image transform for both viewport families and removed the long transform transition that made scroll-linked movement lag behind the page.
- Added a regression test for desktop scroll movement and the desktop displacement cap. Tests have not yet been executed in this environment; deployment preview and browser visual verification remain outstanding.


## Responsive overview grid correction — 31 December 2026

- Source audit found the root cause in the late `premium-refinement.css` breakpoint: primary overview card grids were explicitly reset to one column below 760px, despite earlier two-column rules.
- Added the final responsive stylesheet after the existing refinements so the route-aware mobile grid declarations take precedence.
- Institutional overview tiles and suitable feature/collection grids remain two columns from 341px to 760px. At 320px and narrower they intentionally use one column to preserve usable card widths.
- Long-form reading pages, FAQs, sitemap, timelines and the constitutional atlas retain their deliberate reading order. Tables remain horizontally scrollable inside their own wrappers and must not expand the page.
- Added `tests/e2e/responsive-audit.spec.js` to exercise every static route and representative dynamic route at 10 viewport widths, checking document width and visible element bounds. A separate assertion checks the three primary overview grids at 390px and 320px.
- Verification limitation: the GitHub-connected editing session did not include a local Node project checkout or dependency runtime. Vitest, ESLint, Stylelint and Playwright were not run here. Netlify preview build status and browser/device visual verification remain separate checks; no 100% device pass is claimed.


## Responsive audit follow-up — 31 December 2026
- Corrected the route-specific constitutional Article reference grid so the normal mobile breakpoint uses two columns and the narrowest width uses one.
- Made wide data-table scroll regions explicit for responsive overflow regression testing.
- Expanded Playwright coverage to the route inventory plus parameterised samples and 13 viewport widths through 1920px; added overview-card, bottom-dock and 200% root text-size checks.
- Execution status for this revision: Playwright, Vitest, ESLint and Stylelint **not run** in this session because no local Node/browser execution environment or available Netlify Agent Runner was exposed. Do not treat the tests as passed until run against this commit.


## Homepage slideshow interval correction — 31 December 2026
- Removed the persisted wall-clock cycle anchor and 500ms polling loop. The carousel now starts on the first approved photograph and holds each displayed image for a full 5,000ms before requesting the next transition.
- Uses one per-slide timeout. It resets to a full five-second dwell after hover/focus/global-motion pauses and while the document is hidden; no missed-slide catch-up jump occurs on page load or tab return.
- Preserved eager preload of the next approved image and the rule that the current image remains visible until the next image is ready. An unavailable image is skipped only as a source-failure fallback.
- The slideshow has no manual fast-skip button or dot/counter navigation; the regression test asserts that controls remain absent.
- Added tests for the full 4,999ms hold, the 5,000ms transition, first-slide start after reload and the absence of manual controls.
- Automated test/lint execution and real-browser timing measurement remain **not run** in this GitHub-connected session. A Netlify preview checks the build only.
