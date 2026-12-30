# Presidency & State House — Uganda
### Independent public-information website concept

An independent redesign concept exploring a clearer, more accessible way to navigate public information about the Presidency and State House of Uganda.

> **This is an independent concept, not the official State House website.** It is not commissioned, operated, affiliated with, approved or endorsed by State House, the Presidency or the Government of Uganda.

## Project status

The first static frontend implementation is now present. It provides a responsive, multi-page public-information experience with source-linked institutional summaries and project notices.

| Area | Current state |
|---|---|
| Public-facing frontend | Initial static implementation present |
| Content | Small, source-attributed starter set |
| Runtime architecture | Static HTML, CSS and vanilla JavaScript |
| API / database / authentication | Not required or implemented |
| Forms / citizen-data processing | Not included |
| Automated test suite | Source-level tests included; run manually |
| CI pipeline | Intentionally not configured |
| Deployment | Not selected or approved |
| Production approval | Not granted |

The implementation is a first product slice, not a claim of complete content coverage, official approval or production readiness.

## What the application contains

- **Home:** project introduction, institutional entry points and links to original public sources.
- **The Presidency:** a concise summary based on the Office of the President's published institutional overview.
- **State House:** a source-attributed summary based on the Uganda Media Centre's public State House profile.
- **Public records:** a directory of institutional websites and official publications.
- **About this concept:** explicit project boundaries and identity safeguards.
- **Accessibility:** implementation target and outstanding verification requirements.
- **Privacy:** current static-site data footprint and hosting caveats.

The application uses original typography and abstract CSS artwork. It does not use State House seals, the Coat of Arms, official portraits or unapproved third-party media.

## Architecture

The current implementation is deliberately static and read-only. The browser renders authored HTML and loads shared CSS and a small navigation script. Institutional summaries link back to their source publishers.

```mermaid
flowchart LR
    V[Visitor] --> P[Static HTML pages]
    P --> UI[Shared responsive styles]
    P --> JS[Small navigation script]
    P --> C[Source-attributed summaries]
    C --> S[Official source websites]
    S -->|Original records and services| V
```

There is no application API, database, user account, authentication, analytics integration, payment flow or citizen-submission workflow. Those are intentionally absent because the current scope does not require them.

## Content and source policy

- Institutional claims must be traceable to an authoritative source.
- Summaries must retain the meaning and context of the original record.
- Original publication dates must never be guessed or replaced by review dates.
- Full articles, protected marks and third-party media are not republished without rights clearance.
- Time-sensitive officeholder, Cabinet, programme, legal and statistical information is excluded until verified and reviewed.
- External links are visibly treated as links to other publishers.

Starter source records:
- [Office of the President — About](https://www.op.go.ug/about)
- [State House — official website](https://statehouse.go.ug/)
- [Uganda Media Centre — State House profile](https://www.mediacentre.go.ug/ministry/state-house)
- [Office of the President — Client Charter](https://op.go.ug/sites/default/files/2026-03/CLIENT%20CHARTER%20FY%202025-2026%20-%20%202029-2030.pdf)

## Safety, privacy and accessibility

The site must remain clearly independent. It must not simulate an official government portal or invite visitors to submit personal information. No NINs, passwords, citizen records, payments, appointment requests or case details may be collected.

The accessibility target is WCAG 2.2 Level AA. This is an engineering target, not a conformance claim. Browser, keyboard, screen-reader, contrast and responsive verification remain release activities.

Read [Safety guardrails](docs/04-governance/SAFETY_GUARDRAILS.md), [Security and privacy](docs/04-governance/SECURITY_AND_PRIVACY.md) and [Accessibility requirements](docs/03-design/ACCESSIBILITY.md).

## Quality and delivery

A dependency-free source-level test suite is included. Tests and acceptance checks are run manually against the proposed revision. **There is no GitHub Actions workflow or CI pipeline by design.** No automated check result is implied by a merge.

Before a public release, the project still needs:
- full source and route inventory;
- reviewed factual content and approval ownership;
- approved visual/media assets, if any are introduced;
- manual accessibility and cross-browser review;
- security and privacy review of the actual hosting configuration;
- performance measurement and deployment/rollback ownership.

## Repository map

```text
.
├── assets/
│   ├── css/site.css
│   └── js/site.js
├── docs/
│   ├── 01-project/
│   ├── 02-architecture/
│   ├── 03-design/
│   ├── 04-governance/
│   ├── 05-quality/
│   ├── 06-delivery/
│   └── references/
├── tests/
├── index.html
├── presidency.html
├── state-house.html
├── public-records.html
├── about-concept.html
├── accessibility.html
├── privacy.html
├── package.json
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── SECURITY.md
├── PRIVACY.md
├── ACCESSIBILITY.md
├── LICENSE
└── CHANGELOG.md
```

The [documentation index](docs/README.md) contains the project record, design rules, issue register and release guidance.

## Project governance

- `perez` is the development and integration branch.
- `main` is the release branch.
- Material changes are reviewed through pull requests.
- No CI pipeline is part of this project's delivery model.
- Tests that have not been run must be marked **not run**.
- A merge is not evidence of accessibility, security, legal or production approval.

## Licensing

The repository is not offered under an open-source licence at this stage. See [LICENSE](LICENSE) before copying or distributing project material. No permission to use State House identity, government marks or third-party content is granted.
