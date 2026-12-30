# State House Uganda — Digital Experience Concept

An independent website redesign concept for organising public information about the State House and the Presidency of the Republic of Uganda.

> **This repository is not the official State House website.** It is an independent proposal, not commissioned by, affiliated with, or endorsed by State House, the Presidency, or the Government of Uganda.

## Project overview

The project explores how a public-facing institutional website can make official information easier to find, understand and verify. The intended experience brings institutional information, public communications, national priorities, programme information and service guidance into a coherent, accessible information architecture.

The concept must preserve the distinction between an official government record and an independent presentation of that record. It must never imply that this concept is an authorised government channel or service.

## Current status

| Item | Status |
|---|---|
| Project phase | Documentation and requirements baseline |
| Application implementation | Not present in this repository |
| Deployment | None recorded |
| Automated checks | Not configured |
| Release approval | Not granted |

The diagrams below describe the intended information flow. They do not claim that an application, API or content platform has been implemented.

## Design objectives

- Establish a clear and predictable information architecture.
- Show authoritative source, publication date and review date for factual content.
- Support keyboard, screen-reader, zoom and small-screen use.
- Use restrained institutional design without misusing protected identity assets.
- Separate the concept presentation from official sources and services.
- Minimise personal-data processing and avoid collecting sensitive information without an approved legal and operational basis.

## Intended information architecture

| Area | Intended content |
|---|---|
| State House | Institutional overview, history, administration and public information |
| Presidency | Office information and verified public records |
| Government | Cabinet, constitutional institutions and public records |
| National priorities | Policy and development references with dated sources |
| Initiatives | Programme descriptions, responsible offices and verified updates |
| Media centre | News, speeches, statements, press releases and approved media |
| Public information | Contact guidance, publications, FAQs and legal notices |

The final route inventory must be reconciled with the official site's complete URL catalogue. No completeness claim is made until that source inventory is available.

## Information flow

The proposed experience keeps the visitor interface separate from the authoritative source of record.

```mermaid
flowchart LR
    V[Visitor] --> UI[Responsive website]
    UI --> NAV[Information architecture]
    NAV --> CONTENT[Approved content catalogue]
    CONTENT --> META[Source, publication date and review date]
    META --> PAGE[Published concept page]
    PAGE -->|Reference or official service| OFFICIAL[Official government source]
    PAGE -->|No approved service integration| INFO[Information only]
```

The concept may link to official sources. It must not represent itself as a government system, proxy an official transaction or silently replace an authoritative record.

## Content approval workflow

```mermaid
flowchart TD
    A[Proposed content] --> B{Authoritative source available?}
    B -- No --> H[Hold content and record the gap]
    B -- Yes --> C[Verify wording, owner and date]
    C --> D[Editorial and legal review]
    D --> E{Approved for publication?}
    E -- No --> H
    E -- Yes --> F[Publish with provenance]
    F --> G[Schedule review and correction path]
```

## Non-negotiable safeguards

1. **Institutional distinction:** no false affiliation, endorsement, official domain, official service claim or misleading identity.
2. **Source integrity:** no invented officeholders, appointments, statistics, quotations, legal status, programme outcomes or public notices.
3. **Rights management:** no Coat of Arms, official logo, portrait, photograph, video or font without documented permission.
4. **Privacy:** no collection of NINs, credentials, citizen records or sensitive data in a concept demonstration.
5. **Accessibility:** accessibility is a release requirement, not a visual enhancement.
6. **Security:** no secrets in source control; validate untrusted input; minimise data; review dependencies and security-sensitive changes.
7. **Honest release claims:** build, test, accessibility, security and deployment results require evidence.

Full requirements are in [Safety guardrails](docs/04-governance/SAFETY_GUARDRAILS.md).

## Repository map

```text
.
├── .github/                 Issue and pull-request templates
├── docs/
│   ├── 01-project/          Brief, scope and information architecture
│   ├── 02-architecture/     Logical architecture and content model
│   ├── 03-design/           Accessibility requirements
│   ├── 04-governance/       Safety, privacy, security and content policy
│   ├── 05-quality/          QA strategy and issue register
│   ├── 06-delivery/         Decisions and release rules
│   └── references/          Sources and terminology
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
└── SUPPORT.md
```

Start with the [documentation index](docs/README.md), which is the project record for requirements and decisions.

## Project governance

- `perez` is the development and integration branch.
- `main` is the release branch.
- Normal changes are reviewed through pull requests.
- A documentation update does not count as implementation, testing, security approval or release approval.
- The project cannot be described as production-ready until the release gates in [Release management](docs/06-delivery/RELEASE_MANAGEMENT.md) are satisfied.

## Licensing

The repository is not offered under an open-source licence at this stage. See [LICENSE](LICENSE) before copying, distributing or reusing material. Permission to use State House identity, government marks or third-party content is not granted.
