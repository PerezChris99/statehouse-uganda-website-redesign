# Accessibility requirements

## Target

The implemented interface targets WCAG 2.2 Level AA. This is an acceptance target, not a conformance claim. Automated source-level tests do not establish accessibility conformance.

Reference: [W3C Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/).

## Implemented patterns

- Semantic HTML landmarks and a page-level heading.
- Skip-to-main-content link on every route.
- Explicit document language and responsive viewport metadata.
- Keyboard-operated mobile navigation with an announced expanded state.
- Visible focus styling.
- Responsive layouts for narrow viewports.
- Reduced-motion preference handling.
- Forced-colours support for high-contrast environments.
- Descriptive text links and text-first information hierarchy.

## Outstanding manual verification

- Keyboard-only review of all routes and viewport sizes.
- Screen-reader review with representative desktop and mobile combinations.
- Text and non-text contrast measurements.
- Reflow and zoom review at 320 CSS pixels and high zoom.
- Browser testing across current major engines.
- Review of external-link announcements and navigation state.
- A final audit of every page after visual/content changes.

## Release rule

Do not claim WCAG compliance or accessibility certification until manual testing and remediation are complete and documented against the exact release revision.
