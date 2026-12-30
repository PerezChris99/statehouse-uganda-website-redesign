# ADR-001: Static frontend and no CI pipeline

- **Status:** Accepted
- **Decision date:** 30 December 2026
- **Scope:** Initial public-information concept

## Context

The approved project scope is a read-only information and navigation experience. The initial content set is small, source-attributed and maintained in version control. There is no approved requirement for accounts, forms, user submissions, payments, appointments, case handling, government-system integration or persistent visitor data.

The project owner has also explicitly requested that the repository not contain a CI pipeline.

## Decision

1. Implement the first product slice as static HTML pages, shared CSS and a small vanilla JavaScript file.
2. Keep factual content in reviewed, version-controlled page markup until the volume or editorial workflow justifies a content-management system.
3. Do not add an API, database, authentication, user accounts, forms, analytics or tracking without a new approved requirement and review.
4. Do not add GitHub Actions workflows or another CI pipeline.
5. Keep the test suite dependency-free and execute checks manually. Record the exact revision, test method and result.
6. Select hosting and deployment configuration separately after the content, rights, security and accessibility review.

## Rationale

- Static pages are sufficient for the current read-only product scope.
- The absence of a server-side runtime reduces operational and attack-surface complexity.
- No user-data collection or database is needed.
- The implementation remains portable across static hosting providers.
- Manual verification meets the requested delivery model without introducing a CI pipeline.

## Consequences

- Content changes are code changes and require source review.
- A CMS or backend may be introduced only when content volume, authorised ownership and workflow needs are documented.
- Manual checks can be missed if release discipline is poor; the PR template and release checklist must require evidence.
- Static hosting, request logs, deployment controls and domain ownership still require review before a public release.
- The absence of CI must never be described as successful automated verification.
