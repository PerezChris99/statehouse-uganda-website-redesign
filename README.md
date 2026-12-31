# State House Uganda — Digital Experience Rebuild (Concept)

An independent, non-commissioned digital experience concept that reorganises public information published by the State House of Uganda into a simpler, more accessible and more visually coherent experience.

> **Concept redesign — demonstration only. Not the official State House website.** This project is not commissioned, operated, affiliated with, approved or endorsed by State House, the Presidency or the Government of Uganda. It is not a government service.

## Experience

- **Editorial design:** warm ivory, paper, near-black, deep red and measured yellow accents; system typography and restrained surfaces.
- **Institutional navigation:** six primary destinations — Presidency, State House, Government, National Direction, Media Centre and Public Information — with direct pathways to the Institutional Atlas and Public Documents archive.
- **Source-led pages:** separate pages for the mandate, State House history and administration, Presidential profiles, Cabinet, Constitution, Executive, Legislature, Judiciary, national priorities and public information.
- **Civic Atlas tools:** a constitutional Institutional Atlas with text equivalent, a filterable source-backed History Explorer, and a searchable index of four original-publisher document references.
- **Ten-image hero:** documentary Uganda photography from Wikimedia Commons, with photographer/source/licence attribution and a seven-second crossfade. No visible play button, slide dots, arrows or numeric counter; the global accessibility panel provides a persistent motion pause.
- **Parallax and glass:** desktop hero photography uses fixed attachment; article, gallery, Cabinet and editorial images use progressive scroll-linked parallax. Frosted glass is reserved for the hero panel, navigation, overlays and selected reading surfaces.
- **Responsive layout:** centred full-width hero copy, viewport-aware desktop sections that grow with content, natural mobile/tablet flow, keyboard search (Ctrl/Cmd + K) and reduced-motion/reduced-transparency handling.
- **Security baseline:** restrictive CSP and browser security headers, no production localhost access, same-origin styles/scripts/fonts, a documented image allowlist and static asset caching.
- **Original sources:** key pages link to the exact official source. Summaries are paraphrases and do not replace the publisher’s authoritative record.

See [security posture and release gates](docs/security-posture.md).

See the [live State House source audit](docs/source-audit-2026-12-31.md), [information architecture](docs/information-architecture.md), [route inventory](docs/route-inventory.md), [design system](docs/design-system.md) and [photo credits](docs/credits.md).

## Technology

| Layer | Technology |
|---|---|
| Frontend | React 18, JavaScript JSX, Vite 8 |
| Routing | React Router 6 |
| Interface state | Zustand |
| Localisation | i18next + react-i18next (English, Luganda, Kiswahili) |
| Styling | Hand-authored CSS, CSS Modules, custom properties and cascade layers |
| Demo API | FastAPI / Python 3.11 under mock-api/ |
| Frontend verification | Vitest, React Testing Library, Playwright, axe-core |
| Source quality | ESLint, Stylelint |
| Static hosting | Netlify |
| API hosting | Separate Python host required; not selected |

No TypeScript, Tailwind, UI component framework, CSS-in-JS, Redux, AI-generated human imagery or CI workflow is used.

## Content and source policy

The live State House website is the starting source for the institutional page structure. The concept reduces the number of top-level navigation choices but keeps the original subject areas reachable. The source audit records page-by-page subject mapping and a source-site integrity issue; unrelated injected footer links are not reproduced.

Source-sensitive content is treated carefully:
- Every institutional summary links to its original publisher.
- Cabinet composition, officeholders, appointments, profiles and programme details are dated and rechecked before release.
- The current Cabinet composition shown in the concept is explicitly labelled as source-reported; the official roster remains at the publisher.
- Media items retain their original PPU byline and date. Homepage headlines link to the original State House publication and do not republish full article text.
- Political-party manifestos are labelled separately from official government plans.
- Past Presidents page limitations are disclosed rather than filled with invented biographies.

## Imagery and identity

- Ten real Wikimedia Commons images appear in the hero sequence with source and CC licence links. Only the active and adjacent image elements are requested as the sequence advances.
- The State House Nakasero building photograph is a community-contributed photograph, not official State House/PPU media or endorsement.
- The National Flag, Coat of Arms, State House logo, official portraits and event photography remain withheld pending exact assets, relevant rights/authority and legal review.
- No synthetic portraits, AI-generated images of real people or generic political stock photographs are used.

Read [Brand and symbols](docs/brand-and-symbols.md), [Asset credits](docs/credits.md) and [Legal safeguards](docs/legal-safeguards.md).

## Non-negotiable safeguards

- Keep the independent-concept notice on every public route.
- Do not invent names, offices, Cabinet records, appointments, dates, laws, statistics, initiatives, PPU publications or quotations.
- Do not present the concept as an official government website or government transaction channel.
- No visitor accounts, real-data contact submissions, protocol requests, payments, bookings or citizen case processing.
- Demo forms are disabled. API POST routes return HTTP 410 and confirm that nothing is accepted, stored or transmitted.
- Do not collect NINs, passwords, financial details, health information or citizen case data.
- No National Flag, Coat of Arms or official identity marks without necessary authority and legal review.
- Keep noindex/nofollow and the concept notice in place until content, legal, identity, privacy, security and accessibility gates are passed.

## Architecture

```mermaid
flowchart TD
  Visitor[Visitor] --> Pages[Pre-rendered React pages]
  Pages --> Shell[Shared responsive shell]
  Shell --> Routes[Institutional route catalogue]
  Routes --> Content[Source-linked page summaries]
  Routes --> Media[PPU and image record templates]
  Routes --> State[Zustand display preferences]
  Routes --> Adapter[Demo API adapter]
  Adapter --> API[FastAPI mock service]
  API --> Envelope[isDemo + source + lastUpdated]
  Envelope --> Collections[Verified-only record collections]
  Content --> Visitor
  Media --> Visitor
  Collections --> Visitor
```

Official source records remain with their publishers. The concept links outward and does not impersonate or proxy government services.

## Repository status

| Area | Status |
|---|---|
| Light-only visual system | Implemented in source; browser visibility audit pending |
| Six-section navigation | Implemented in source |
| Institutional pages | Implemented as source-linked summaries; some full records remain linked to original publisher |
| Institutional Atlas | Three-arm explainer with text equivalent and separate State House support note |
| History Explorer | Four existing source-backed entries with keyboard-operable filters |
| Public Documents | Searchable/filterable index of four existing publisher reference pages; no hosted files |
| CSS architecture | Ordered component modules; historical refinements retained pending visual regression review |
| Ten-image hero slideshow | Implemented with attribution, no visible controls, global accessibility pause and reduced-motion support; browser test pending |
| Cabinet | Source-reported composition displayed; official roster linked, not mirrored as a live database |
| PPU news | Selected dated source links; full articles remain with original publisher |
| Wikimedia hero photographs | Ten sources and licences recorded |
| Official State House identity | Blocked on approval and exact official files |
| National Flag / Coat of Arms | Withheld pending legal authority and review |
| Luganda / Kiswahili | UI labels exist; full-page translations need human review |
| Vite build / prerender | Netlify preview ready for current branch head; browser checks remain pending |
| Tests, lint and browser QA | Not yet run for current branch head |

The code has not been declared production-ready. See [QA report](docs/qa.md), [problems](docs/problems.md) and [backlog](docs/backlog.md).

## Development and release policy

- perez is the development branch.
- main is the production branch and is changed only through an approved release.
- No CI pipeline or GitHub Actions workflow is used.
- Manual test results must identify the exact code revision and method. A check not run is marked **not run**.
- Keep content/source changes, visual changes and verification evidence documented.
- Do not lift noindex or publish to production without explicit release approval and completion of the release gates.

## Key documents

- [Live State House source audit](docs/source-audit-2026-12-31.md)
- [Route inventory](docs/route-inventory.md)
- [Information architecture](docs/information-architecture.md)
- [Design system](docs/design-system.md)
- [Brand and symbols](docs/brand-and-symbols.md)
- [Media and asset credits](docs/credits.md)
- [Source register](docs/references/SOURCE_REGISTER.md)
- [Mock API contract](docs/mock-api.md)
- [Redirect migration](docs/redirects.md)
- [SEO and structured data](docs/seo-and-structured-data.md)
- [Accessibility](docs/accessibility.md)
- [Legal safeguards](docs/legal-safeguards.md)
- [QA report](docs/qa.md)
- [Netlify hosting](docs/netlify-hosting.md)
