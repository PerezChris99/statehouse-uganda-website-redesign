# Documentation index

This is the project record for product scope, implementation decisions, information architecture, source provenance, security, accessibility, quality, hosting and release gates.

## Project definition
- [Project brief](01-project/PROJECT_BRIEF.md) — purpose, audience and outcomes.
- [Scope](01-project/SCOPE.md) — included work, exclusions and dependencies.
- [Information architecture](01-project/INFORMATION_ARCHITECTURE.md) — proposed hierarchy and route governance.
- [Implemented route inventory](route-inventory.md) — React route catalogue and template coverage.
- [Information architecture details](information-architecture.md) — navigation parentage and visitor paths.

## Architecture and design
- [Application architecture](02-architecture/OVERVIEW.md) — current React/Vite frontend and service boundaries.
- [Content model](02-architecture/CONTENT_MODEL.md) — provenance, lifecycle and rights fields.
- [Decisions](decisions.md) — accepted implementation and product decisions.
- [Design system](design-system.md) — tokens, layout, typography and motion.
- [Brand and symbols](brand-and-symbols.md) — national palette, identity and asset restrictions.
- [Credits](credits.md) — code, font and media attribution status.

## Governance
- [Safety guardrails](04-governance/SAFETY_GUARDRAILS.md) — institutional identity, factuality, privacy and rights.
- [Security and privacy](04-governance/SECURITY_AND_PRIVACY.md) — threat areas and minimum controls.
- [Legal safeguards](legal-safeguards.md) — independent concept boundaries and release rules.
- [Content governance](04-governance/CONTENT_GOVERNANCE.md) — authoritative sources and corrections.

## Accessibility, SEO and performance
- [Accessibility](accessibility.md) — current implementation intent and verification.
- [Accessibility standard](03-design/ACCESSIBILITY.md) — WCAG 2.2 target.
- [SEO and structured data](seo-and-structured-data.md) — metadata, sitemap and safe schema choices.
- [Performance](performance.md) — targets, measurement requirements and known limits.

## API and hosting
- [Mock API](mock-api.md) — FastAPI endpoints, envelopes, disabled submissions and rate limit.
- [Netlify hosting](netlify-hosting.md) — build/publish, CSP, static rendering and separate API configuration.
- [Redirect migration](redirects.md) — old WordPress URL export dependency and 301 process.

## Quality and delivery
- [QA report](qa.md) — what has actually been checked and what has not.
- [Problems register](problems.md) — findings, root cause, remediation and re-audit.
- [Backlog](backlog.md) — deferred work and re-entry conditions.
- [QA strategy](05-quality/QA_STRATEGY.md) — manual and automated verification layers.
- [Release management](06-delivery/RELEASE_MANAGEMENT.md) — branch and final release gates.

No CI pipeline is part of the delivery model. Manual verification evidence is required before release.
