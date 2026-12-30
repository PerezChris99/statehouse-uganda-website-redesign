# Application architecture

## Current implementation

The first application slice is a static, multi-page website built with semantic HTML, shared CSS and a small vanilla JavaScript file for responsive navigation. It is designed to be read-only and deployable to a static host.

No API, database, CMS, user account, authentication or data-submission service is implemented. These capabilities are not needed by the approved concept scope.

See [ADR-001 — Static frontend and no CI pipeline](ADR-001-STATIC-FRONTEND.md) for the technology decision.

## Runtime flow

```mermaid
flowchart TB
    V[Visitor] --> HTML[Static HTML route]
    HTML --> CSS[Shared responsive CSS]
    HTML --> JS[Navigation enhancement]
    HTML --> FACTS[Source-attributed content]
    FACTS --> LINKS[Direct external source links]
    LINKS --> GOV[Original institutional publisher]
    GOV -->|Official record or service| V
```

## Page inventory

| Route | Purpose |
|---|---|
| `index.html` | Homepage and primary navigation |
| `presidency.html` | Office of the President overview |
| `state-house.html` | State House overview |
| `public-records.html` | Official source directory |
| `about-concept.html` | Independence statement and project boundaries |
| `accessibility.html` | Accessibility target and verification limits |
| `privacy.html` | Static-site privacy notice |

## Separation of concerns

- **Presentation:** page markup and page-level content.
- **Shared design:** typography, colour, responsive layout, focus and reduced-motion styles in `assets/css/site.css`.
- **Interaction:** mobile navigation and current-year display in `assets/js/site.js`.
- **Content governance:** source attribution and review policy in project documentation.
- **External records:** authoritative content remains on the publisher's domain.

## Security and privacy boundaries

- No personal-data forms, logins, payment or booking features.
- No third-party analytics or behavioural-tracking script.
- No secrets or private API keys in client-side assets.
- External links open in a separate tab with `noopener noreferrer`.
- Hosting request logs and retention are determined by the eventual hosting provider and must be reviewed before deployment.

## Deliberately unresolved

- Hosting provider, domain, DNS, TLS and deployment configuration.
- Complete legacy URL inventory and redirects.
- Approved institutional identity/media asset package.
- CMS or API needs, should an authorised content workflow later be required.
- Data-processing model, only if future scope genuinely requires it.

Any change that adds data collection, dynamic services or official-system integration requires a separate architecture, privacy and threat-model decision.
