# Quality assurance strategy

## Current state

No application code, build system, test runner or CI workflow is present in the repository. This is the planned verification strategy, not a report of tests already passed.

## Test layers after implementation

1. **Static analysis:** formatting, linting, type or syntax checks, dependency and secret scanning.
2. **Unit tests:** content transformation, route resolution, state and utility functions.
3. **Component tests:** controls, page templates, validation, focus management and loading/empty/error states.
4. **Integration tests:** navigation, content retrieval, API boundaries and approved external-link behaviour.
5. **End-to-end tests:** primary visitor journeys on desktop and mobile viewports.
6. **Accessibility tests:** automated tooling plus keyboard, zoom, screen-reader and manual contrast review.
7. **Security tests:** threat-model review, dependency scanning, access-control tests and targeted manual verification.
8. **Performance tests:** representative production-like routes with real content and optimised assets.
9. **Content QA:** source, dates, translation, rights, correction and institutional identity review.

## Definition of done

A change is complete only when:
- acceptance criteria are met;
- relevant automated and manual tests pass;
- no new unresolved critical/high finding is introduced;
- accessibility and responsive behaviour are reviewed;
- content and asset provenance is recorded;
- documentation and issue register are updated;
- rollback or recovery impact is understood.

## Evidence

Record the revision, environment, command or method, result and known limitations. A check that was not run must be marked **not run**. A passing unit suite does not establish security, accessibility, performance or production readiness.
