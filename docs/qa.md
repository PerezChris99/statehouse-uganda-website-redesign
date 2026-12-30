# QA and release readiness report

- **Report date:** 30 December 2026
- **Branch:** `perez`
- **Test approach:** source review and targeted test additions; no CI pipeline.
- **Deployment:** no successful publish confirmed. The latest supplied Netlify log showed Vite completing the client bundle (1,617 modules) before prerendering failed on the extensionless React Router ESM server import. PR #8 merged the explicit `react-router-dom/server.mjs` correction into `main`; a full post-merge build log has not yet been supplied.

## Implemented and source-reviewed

| Area | Status | Evidence / limitation |
|---|---|---|
| React 18 + Vite + JSX source | Implemented | React entry, JSX page shell and Vite configuration are in repository. |
| React Router route inventory | Implemented | `src/routes.js` contains supplied static and parameterised routes. Browser refresh verification not run. |
| Zustand and i18next | Implemented foundation | Persistent preferences and 3 locale resource sets; full page translations not reviewed. |
| Theme preference | Implemented; browser verification pending | System, light and dark settings; validated persistence; theme bootstrap before styles; masthead toggle and accessibility-panel selector. |
| Semantic light/dark palette | Implemented; contrast verification pending | Canvas, surfaces, text, borders, navigation, footer, focus and control foregrounds are separated into semantic tokens. |
| Responsive visual system | Implemented source changes; viewport verification pending | Mobile navigation, constrained hero typography, safe-area-aware consent layout, reserved space for accessibility control, and non-fixed demo ribbon. |
| Motion and interaction | Implemented source changes; browser verification pending | Subtle hero and card treatment; reduced-motion override retained. No unapproved official or AI-generated imagery introduced. |
| Mock API route contract | Implemented | Read-only fixtures intentionally empty until verified sources are approved. |
| API pytest checks | Partially checked | Six baseline checks passed in a temporary local harness before the final rate-limit and exception-handler additions; the final expanded suite has not been rerun as a whole. |
| Disabled contact/protocol flows | Implemented | Form fieldsets disabled; API POST returns 410, accepted/stored/transmitted false. |
| Netlify build/pre-render files | Build not fully verified | The latest supplied log completed Vite asset generation and then failed in prerender due to Node ESM resolution. PR #8 merged the explicit `server.mjs` import fix; no later full build result has been supplied. |
| CI workflows | Not present | No `.github/workflows` files; intentionally no CI. |

## Tests added in this visual pass

- `tests/preferences.test.jsx` covers all three theme choices and resetting the display settings.
- These tests have been committed but have **not yet been executed** in a local or Netlify environment.

## Not run / not verified

| Check | Status | Reason |
|---|---|---|
| Full `npm run build` after PR #8 and this pass | Not run | Needs a fresh deploy preview or local dependency environment. |
| `npm test` / Vitest / RTL | Not run | New tests are committed; a complete test run is pending. |
| `npm run lint` / Stylelint | Not run | No current lint output. |
| Playwright critical journeys | Not run | Browser checks have not run against a successful preview. |
| axe-core audits | Not run | Browser runtime audit not run. |
| Keyboard and screen-reader review | Not run | Requires browser/assistive-technology review. |
| Theme token contrast estimates | Source-level calculation | Main text, muted text, links and primary button text exceed 4.5:1 in both palettes; control borders are approximately 3.30:1 (light) and 3.62:1 (dark) against their field backgrounds. These calculations do not replace browser-level WCAG review. |
| Lighthouse / LCP / CLS / INP | Not run | No verified deployed preview. |
| Dark/light mode on real devices | Not run | First-paint and persisted-state paths are implemented; OS changes, browser storage and viewport behaviour still require verification. |
| Responsive overlap checks | Not run | CSS now reserves space for consent/accessibility controls; actual 320px, tablet and desktop browser checks remain necessary. |
| Netlify route refresh, headers and rollback | Not verified | No successful full deployment confirmation. |
| Legacy URL redirects | Blocked | Complete live WordPress sitemap/posts/pages/categories export not supplied. |
| Authentic image rights | Blocked | No official PPU/State House asset package or written permission supplied. |
| Full Luganda/Kiswahili content | Blocked | Human translations and native-language review not supplied. |

## Current release gates

**Open P0/P1 items remain.** Do not label the site complete or production-ready yet.

1. Run the full frontend install/build/test/lint and Playwright suite in an environment with npm registry access.
2. Obtain the complete WordPress URL export and produce/test 301 mappings.
3. Obtain official current biographies, Cabinet list, institutional structure, bills, verified initiative records and source-owner review.
4. Obtain written use permissions and authentic image files from the correct rights holders.
5. Complete human-reviewed Luganda/Kiswahili content.
6. Complete WCAG 2.2 AA / NITA-U review, axe-core and screen-reader testing.
7. Complete Lighthouse and Web Vitals checks against a Netlify preview.
8. Host the separate mock API and set the exact Netlify API URL/CORS/CSP allow-list.
9. Obtain final legal/content/identity approval before lifting noindex and robots restrictions.

No test result is inferred from a merge or the absence of a CI status.
