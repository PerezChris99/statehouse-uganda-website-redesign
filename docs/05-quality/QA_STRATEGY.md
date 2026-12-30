# Quality assurance strategy

## Delivery model

This repository intentionally has no CI pipeline or GitHub Actions workflow. Verification is carried out manually for the exact candidate revision and recorded in the pull request. The absence of CI is a project decision, not a passing check.

A dependency-free Node test suite provides source-level smoke checks for route presence, metadata, navigation targets and prohibited form controls. These checks do not replace browser or human review.

## Verification layers

1. **Source checks:** required pages, metadata, local destinations and no-form policy.
2. **HTML review:** document structure, landmarks, heading order, link names and external-link safety.
3. **Responsive review:** desktop, tablet and narrow mobile layouts; zoom and reflow.
4. **Keyboard review:** skip link, menu disclosure, focus visibility, Escape handling and navigation.
5. **Assistive-technology review:** screen-reader announcements and reading order on representative routes.
6. **Accessibility review:** contrast, text sizing, reduced motion and forced-colours behaviour.
7. **Security and privacy review:** external links, no secrets, no collection controls, no trackers and host configuration.
8. **Content review:** source authority, wording, source context, review date, rights and correction handling.
9. **Performance review:** deployed page weight, caching, Core Web Vitals and mobile network behaviour.

## Definition of done

A change is complete only when:
- acceptance criteria are met;
- the relevant source tests and manual checks have actually been run;
- no new unresolved critical/high finding is introduced;
- keyboard and responsive behaviour are reviewed;
- content and asset provenance is recorded;
- documentation and issue register are updated;
- rollback or recovery impact is understood.

## Evidence format

Record the revision, environment, command or method, result, reviewer and known limitations. A check not run must be marked **not run**. A passing source test does not establish security, accessibility, performance or production readiness.
