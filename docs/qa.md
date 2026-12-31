# QA and release readiness report

- **Report date:** 31 December 2026
- **Branch:** perez
- **Current work:** source-based institutional restructuring, ten-image hero slideshow and light-theme visibility pass.
- **Verified application commit:** 35fda71a65fca9adbba3d1d4a36c5c77bd262326
- **Netlify preview:** ready — deploy ID 6b3604ecc83015edcaa58e83.
- **Preview URL:** https://deploy-preview-12--statehouseug-concept.netlify.app
- **Verification policy:** no check is marked passed unless there is recorded evidence. No CI workflow is used.

## Current implementation

| Area | Status | Evidence / limitation |
|---|---|---|
| Live State House source audit | Implemented in documentation | docs/source-audit-2026-12-31.md maps public-facing State House pages and identifies a source-site integrity concern. |
| Primary navigation | Source updated | Six coherent destinations: Presidency, State House, Government, National Direction, Media Centre and Public Information. Previous concept URLs remain in route inventory. |
| Institutional pages | Implemented in source; preview build ready | Dedicated summaries/hubs for the Presidency, State House, history, administration, Government, Cabinet, constitutional branches, national priorities, initiatives, Media Centre and public information. Pages carry source links. |
| Source attribution | Source updated | Direct official page links and source panels added. Current/volatile details are labelled source-reported and require rechecking. |
| State House administrative structure | Source updated | Published leadership positions and 15 source-listed unit names are organised in a page. Remits are summarised only where the official overview explains them. Sensitive operational detail is omitted. |
| Cabinet information | Partial/source-linked | Current source page's published counts (32 Cabinet Ministers / 50 Ministers of State) are labelled as source-reported. The official roster remains linked at the publisher to avoid a stale cached roster. |
| Media Centre | Source updated | Separate news, speeches, statements, releases, photo and video sections; PPU byline/date/source and rights requirements retained. The homepage links to selected recent PPU records rather than claiming a live feed. |
| Ten-image hero slideshow | Implemented; preview build ready | Ten high-resolution Wikimedia Commons images with photographer/source/licence links, alternative text and dimensions. Automatic seven-second crossfade, manual controls, pause, reduced-motion and visibility handling. Only the active slide and adjacent slides are requested; inactive attribution links are removed from tab order. |
| Photo rights record | Documentation updated | Ten source records and licences are recorded in docs/credits.md. The State House Nakasero photograph is explicitly third-party photography, not official PPU media or endorsement. The Parliament building photo was replaced with Lake Bunyonyi to avoid incidental national symbols in this independent concept. |
| Light-only visibility system | Source updated; browser check pending | Whitesmoke/white reading surfaces, black typography, black utility/navigation/footer bands and yellow accents. A collision with the legacy hidden-carousel rule was corrected; browser rendering check remains outstanding. |
| National Flag / Coat of Arms | Deliberately withheld | No use until the required authority and legal review are documented. |
| Personal data and government transactions | Safeguard retained | No live citizen submissions, payments, appointments, booking, account or case-handling functions. Contact/protocol mock controls remain disabled. |
| Source-site integrity issue | Documented | Unrelated injected external commercial links were observed on the original site's output and are excluded from the concept. See the source audit. |

## Netlify build evidence

Netlify deploy for application commit 35fda71a65fca9adbba3d1d4a36c5c77bd262326 reached state ready:
- Deploy ID: 6b3604ecc83015edcaa58e83
- 52 generated pages and 2 assets changed/uploaded
- Five redirect rules and six header rules processed without errors
- No Netlify Functions were deployed, as expected for the static frontend

This confirms the Vite build and prerender deployment step. It does not confirm interactive browser QA, remote image success, responsive overlap or production readiness.

## Tests added or updated

- tests/routes.test.js includes the new primary hubs.
- tests/hero-crossfade.test.jsx checks ten approved slides, manual controls, active-slide keyboard focus, adjacent-slide loading and rejection of incomplete/unapproved slide sets.
- tests/preferences.test.jsx continues to check the light-only display settings.
- Tests have not yet been executed in this environment.

## Not run / not verified

| Check | Status | Reason |
|---|---|---|
| npm test / Vitest / RTL | Not run | No current test log. |
| npm run lint / Stylelint | Not run | No current lint log. |
| Playwright critical journeys | Not run | Must run against the ready preview. |
| axe-core audits | Not run | Browser runtime audit not run. |
| Manual keyboard and screen-reader review | Not run | Requires browser/assistive-technology review. |
| 320px / tablet / desktop responsive review | Not run | Source CSS is updated; actual rendered overlap checks remain required. |
| Carousel timing and reduced-motion behaviour | Not run | Source logic and unit tests are added; browser timing and screen-reader behaviour still require testing. |
| Remote image loading / CSP | Not run | Image sources and CSP are source-checked; live requests and image rendering remain pending. |
| Lighthouse / LCP / CLS / INP | Not run | Requires a stable preview and browser audit. |
| Manual refresh of every generated route | Not run | Netlify generated the pages; manual deep-link refresh still needs testing. |
| Actual HTTP response-header inspection / rollback | Not run | Netlify processed header rules; manual response and rollback checks remain required. |
| Legacy URL redirects | Blocked | Complete live WordPress URL export is not available. |
| Complete Cabinet data synchronisation | Not implemented | Current State House page is linked; no independently maintained live roster sync. |
| Complete official biographies / past-president archive | Partial/source-linked | Source pages are linked; current and historical records need review and dates before local publication. |
| Official identity marks, portraits and event photography | Blocked | Written State House/PPU permissions and exact official files not supplied. |
| National Flag and Coat of Arms display | Blocked | Ministerial authority and legal review remain required for this professional concept. |
| Human-reviewed Luganda / Kiswahili pages | Not run | UI labels exist; full-page translations and native-language review are incomplete. |

## Release gates

Do not label this concept production-ready or officially approved.

1. Run Vitest, lint, Playwright and axe-core against the ready preview.
2. Inspect all ten images in desktop, tablet and mobile hero layouts; validate external requests, captions, crops and source/licence links.
3. Manually check route refreshes, keyboard menus, slideshow controls, reduced motion, cookie consent and accessibility panel.
4. Obtain a complete legacy URL export and test necessary 301 redirects.
5. Obtain content-owner sign-off on official biographies, appointments, Cabinet, plans and all time-sensitive information.
6. Obtain image/identity permissions and any required legal authority before official symbols, portraits or PPU media are used.
7. Complete human-reviewed Luganda and Kiswahili content.
8. Complete privacy, legal, WCAG 2.2 AA / NITA-U and Lighthouse reviews.
9. Keep noindex and the independent-concept notice until approvals are documented.
