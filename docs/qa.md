# QA and release readiness report

- **Report date:** 30 December 2026
- **Branch:** `perez`
- **Test approach:** manual source review and local test harnesses; no CI pipeline.
- **Deployment:** none; Netlify configuration only.

## Implemented and source-reviewed

| Area | Status | Evidence / limitation |
|---|---|---|
| React 18 + Vite + JSX source | Implemented | React entry, JSX page shell and Vite configuration are in repository. Production build has not run. |
| React Router route inventory | Implemented | `src/routes.js` contains the supplied static and parameterised routes. Browser refresh verification not run. |
| Zustand and i18next | Implemented foundation | Persistent preferences and 3 locale resource sets; full page translations not reviewed. |
| Hand-written CSS and CSS Modules | Implemented foundation | Cascade layers, tokens, responsive CSS and scoped table CSS; Stylelint not run. |
| Mock API route contract | Implemented | Read-only fixtures intentionally empty until verified sources are approved. |
| API pytest checks | <span>8 passed</span> | Executed in a temporary local test project reconstructed from committed API/test source. Not a GitHub workflow. |
| Disabled contact/protocol flows | Implemented | Form fieldsets disabled; API POST returns 410, accepted/stored/transmitted false. |
| Netlify build/pre-render files | Prepared | `netlify.toml`, `_redirects`, `_headers`, pre-render script and 404 output configured. No Netlify deploy/build yet. |
| CI workflows | Not present | No `.github/workflows` files; intentionally no CI. |

## Not run / not verified

| Check | Status | Reason |
|---|---|---|
| `npm install` | Not run successfully | npm registry lookup failed with DNS `EAI_AGAIN`; dependency packages could not be installed in this environment. |
| `npm run build` | Not run | Vite and frontend dependencies are not installed locally. |
| `npm test` / Vitest / RTL | Not run | Dependencies unavailable. |
| `npm run lint` / Stylelint | Not run | Dependencies unavailable. |
| Playwright critical journeys | Not run | Browser dependencies and frontend packages unavailable. |
| axe-core audits | Not run | Browser runtime unavailable. |
| Keyboard and screen-reader review | Not run | Requires browser/assistive technology review. |
| Contrast verification | Not run | No measured per-pair report yet. |
| Lighthouse / LCP / CLS / INP | Not run | No deployed preview. |
| Netlify route refresh, headers and rollback | Not run | No Netlify site linked or deployed in this task. |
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
