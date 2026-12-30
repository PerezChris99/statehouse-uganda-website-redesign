# State House Uganda — Digital Experience Rebuild (Concept)

An independent, non-commissioned digital experience concept for navigating public information about the Presidency and State House of Uganda.

> **Concept redesign — demonstration only. Not the official State House website.** This project is not commissioned, operated, affiliated with, approved or endorsed by State House, the Presidency or the Government of Uganda. It is not a government service.

## Technology

| Layer | Technology |
|---|---|
| Frontend | React 18, JavaScript JSX, Vite 8 |
| Routing | React Router 6 |
| Interface state | Zustand |
| Localisation | i18next + react-i18next (English, Luganda, Kiswahili resources) |
| Styling | Hand-authored CSS, CSS Modules, custom properties, cascade layers, container queries and responsive layout |
| Demo API | FastAPI / Python 3.11 under `mock-api/` |
| Frontend verification | Vitest, React Testing Library, Playwright, axe-core |
| Source quality | ESLint, Stylelint |
| Static hosting | Netlify (prepared; not deployed) |
| API hosting | Separate Python host required; not yet selected |

No TypeScript, Tailwind, UI component framework, CSS-in-JS, Redux, AI-generated human imagery or CI workflow is used.

## Product scope

The application contains the supplied route inventory for About Uganda, the State House, the Presidency, Government, National Priorities, Presidential Initiatives, the Media Centre, contact and protocol information, service documents, FAQs, sitemap, search and legal pages.

Static routes are pre-rendered for direct loading and no-JavaScript first content. Parameterised routes receive pre-rendered demonstration templates. Shared templates support articles, media archives, galleries, historical profiles, bills and initiatives. Cabinet and Assented Bills have accessible data-table templates.

The mock API returns demonstration envelopes with `source`, `lastUpdated` and `isDemo: true`. The people, Cabinet, bills, initiative and media arrays are intentionally empty until authorised, source-verified records are available.

## Non-negotiable safeguards

- Do not invent names, offices, Cabinet records, appointments, dates, laws, statistics, initiatives, PPU publications or quotations.
- Every future news article, speech, statement and press release must display **By PPU**, its original publication date and authoritative source.
- Statistics require a current authoritative source and a last-updated date. Unverified or stale figures are omitted.
- Official portraits, Coat of Arms, State House identity and photographs require exact official files and written permission. No AI-generated images of real people or generic stock portraits.
- No visitor accounts, real-data contact submissions, protocol requests, payments, bookings or citizen case processing.
- Demo forms are disabled. API POST routes return HTTP 410 and confirm that nothing is accepted, stored or transmitted.
- Translations are not represented as complete until human-reviewed in Luganda and Kiswahili.
- Keep the independent-concept notice and crawl block in place until the content, legal, identity and rights gates are approved.

Read [Safety guardrails](docs/04-governance/SAFETY_GUARDRAILS.md), [Brand and symbols](docs/brand-and-symbols.md), [Legal safeguards](docs/legal-safeguards.md) and [Privacy](PRIVACY.md).

## Architecture

```mermaid
flowchart TD
  Visitor[Visitor] --> Pages[Pre-rendered React pages]
  Pages --> Shell[Shared responsive shell]
  Shell --> Routes[React Router route templates]
  Routes --> State[Zustand preferences]
  Routes --> Locale[i18next language resources]
  Routes --> Adapter[Demo API adapter]
  Adapter --> API[FastAPI mock service]
  API --> Envelope[isDemo + source + lastUpdated]
  Envelope --> Templates[Verified-only content templates]
  Templates --> Visitor
```

Official source records remain with their publishers. The concept links outward and does not impersonate or proxy government services.

## Repository status

| Area | Status |
|---|---|
| React/Vite/JSX frontend | Source implemented on `perez`; production build not yet executed |
| Supplied route catalogue | Route patterns represented; browser verification not yet run |
| Shared shell and page templates | Implemented in source; visual/keyboard audit pending |
| Demo API contract | Implemented; 8 API contract has been exercised with local temporary test harnesses; the final combined test run is not confirmed against a checkout |
| Real official content | Blocked on source verification and content-owner review |
| Official portraits / media / identity | Blocked on written rights and source files |
| Luganda / Kiswahili | UI labels exist; full route translations require human review |
| Netlify | Build, pre-render, redirect and header configuration prepared; no deploy preview yet |
| Legacy 301 redirects | Blocked on complete live WordPress URL export |
| Accessibility / performance | Engineering patterns present; full axe, manual and Lighthouse audits not run |

The code has not been declared production-ready. See [QA report](docs/qa.md), [problems](docs/problems.md) and [backlog](docs/backlog.md).

## Development and release policy

- `perez` is the development branch.
- `main` is the production branch and must not be changed until the final release gate passes.
- No CI pipeline or GitHub Actions workflow is used.
- Manual test results must identify the exact code revision and method. A check not run is marked **not run**.
- Every decision belongs in [docs/decisions.md](docs/decisions.md); every defect in [docs/problems.md](docs/problems.md); each deferral in [docs/backlog.md](docs/backlog.md).

## Netlify hosting

Netlify build configuration uses `npm run build`, publishes `dist/`, pre-renders route HTML, and generates content-security policy hashes for the JSON-LD metadata. The Python API runs separately. See [Netlify hosting preparation](docs/netlify-hosting.md). No production deployment has been made.

## Key documents

- [Route inventory](docs/route-inventory.md)
- [Information architecture](docs/information-architecture.md)
- [Design system](docs/design-system.md)
- [Brand and symbols](docs/brand-and-symbols.md)
- [Media and asset credits](docs/credits.md)
- [Mock API contract](docs/mock-api.md)
- [Redirect migration](docs/redirects.md)
- [SEO and structured data](docs/seo-and-structured-data.md)
- [Performance targets](docs/performance.md)
- [Accessibility](docs/accessibility.md)
- [Legal safeguards](docs/legal-safeguards.md)
- [QA report](docs/qa.md)
- [Netlify hosting](docs/netlify-hosting.md)
