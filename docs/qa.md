# QA and release readiness report

- **Report date:** 30 December 2026
- **Branch:** `perez`
- **Test approach:** source review and targeted test additions; no CI pipeline.
- **Deployment evidence:** Netlify deploy preview for the previously merged PR #9 is ready (deploy ID `6b352a5e4a39b6a8449f50dc`). It is tied to the earlier commit `9da9b150612b428d118b0166bd7ded492ea0bdd3`, not the current light-only/photo changes. A new preview must verify this pass before any release decision.

## Implemented in the current light-only/photo pass

| Area | Status | Evidence / limitation |
|---|---|---|
| Light-only rendering | Source updated | Removed theme state, selector, masthead toggle and bootstrap theme resolution. The document forces `color-scheme: light`. Needs browser verification. |
| Whitesmoke / yellow / black palette | Source updated | Semantic values defined in `src/styles/tokens.css`; utility bar, navigation and footer are black; yellow reserved for actions/highlights. |
| Real documentary photography | Source updated | One community photo of State House Nakasero and three Uganda context photographs appear on the homepage with photographer, source and CC BY-SA 4.0 links. |
| National Flag / Coat of Arms | Deliberately withheld | No use until the required Ministerial authority and legal review are documented. See [brand and symbols](brand-and-symbols.md). |
| Image CSP | Source updated | `img-src` allows only the Wikimedia thumbnail and upload origins in addition to self/data. |
| Image alt text and dimensions | Source updated | Images have descriptive alt text, explicit dimensions, and lazy loading for gallery items. |
| Independent concept notice | Retained | Hero image caption clarifies that the photo is third-party media and does not represent official State House/PPU communication or endorsement. |
| Accessibility display controls | Source updated | Text scale, high contrast and link underline remain; theme controls removed. |

## Tests updated

- `tests/preferences.test.jsx` now checks that no theme selector or theme state exists and that accessibility preferences still reset correctly.
- The tests have **not yet been executed** in this environment.

## Not run / not verified

| Check | Status | Reason |
|---|---|---|
| Full `npm run build` | Not run for latest commit | Requires a fresh deploy preview or local dependency environment. |
| `npm test` / Vitest / RTL | Not run | Current tests have not run. |
| `npm run lint` / Stylelint | Not run | No current lint output. |
| Playwright critical journeys | Not run | Must run against the new preview. |
| axe-core audits | Not run | Browser runtime audit not run. |
| Keyboard and screen-reader review | Not run | Requires browser/assistive-technology review. |
| Theme/contrast browser checks | Not run | Source palette is light-only; browser contrast and forced-colour checks still required. |
| Responsive overlap checks | Not run | Actual 320px, tablet and desktop browser checks remain required. |
| Remote image load/CSP verification | Not run | Image URLs and CSP are source-checked; live browser requests still need checking. |
| Lighthouse / LCP / CLS / INP | Not run | No latest preview score for the light-only/photo pass. |
| Netlify route refresh, headers and rollback | Not verified for latest commit | The ready preview predates the current changes. |
| Legacy URL redirects | Blocked | Complete live WordPress sitemap/posts/pages/categories export not supplied. |
| Official brand, National Flag and Coat of Arms | Blocked | Ministerial authority and rights-holder documentation not supplied. |
| Official event photography | Blocked | Written State House/PPU reuse permission not supplied. |
| Full Luganda/Kiswahili content | Blocked | Human translations and native-language review not supplied. |

## Current release gates

**Open P0/P1 items remain.** Do not label the site complete or production-ready yet.

1. Run the full frontend install/build/test/lint and Playwright suite.
2. Verify image loads, attribution, CSP and responsive crops on the latest Netlify preview.
3. Obtain the complete WordPress URL export and produce/test 301 mappings.
4. Obtain official current biographies, Cabinet list, institutional structure, bills, verified initiative records and source-owner review.
5. Obtain Ministerial authority for National Flag/Armorial Ensign use if the business/professional presentation requires them, plus exact official identity files and legal review.
6. Obtain written use permissions and original files for State House/PPU event photography and official portraits.
7. Complete human-reviewed Luganda/Kiswahili content.
8. Complete WCAG 2.2 AA / NITA-U review, axe-core and screen-reader testing.
9. Complete Lighthouse and Web Vitals checks against a Netlify preview.
10. Host the separate mock API and set the exact Netlify API URL/CORS/CSP allow-list.
11. Obtain final legal/content/identity approval before lifting noindex and robots restrictions.

No test result is inferred from a merge or the absence of a CI status.
