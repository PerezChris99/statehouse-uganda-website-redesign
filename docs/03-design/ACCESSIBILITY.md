# Accessibility standard

## Target

Target WCAG 2.2 Level AA for the implemented interface. This is an acceptance target, not a claim of conformance. The repository currently has no running application to audit.

Reference: [W3C Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/).

## Design and implementation requirements

- Semantic HTML landmarks and a logical heading hierarchy.
- Keyboard access to every interactive control.
- Visible focus indicators and no keyboard traps.
- Skip navigation to the main content.
- Menus and dialogs with correct names, roles, states and keyboard behaviour.
- Form controls with persistent labels, instructions and actionable errors if forms are ever approved.
- Text and non-text contrast meeting the applicable WCAG success criteria.
- Reflow at narrow viewport widths and support for browser zoom.
- Text resizing without loss of content or functionality.
- Reduced-motion support; no essential information conveyed only through animation.
- Descriptive link names and alternative text for meaningful images.
- Captions or transcripts for relevant audio/video content.
- Language metadata that matches the actual content language.
- Tables with appropriate headers and captions.

## Verification

For each release candidate:
1. Run automated checks on representative page templates.
2. Complete keyboard-only journeys.
3. Inspect at 320 CSS px and high zoom.
4. Test screen-reader output on key journeys.
5. Check text, controls, focus and non-text contrast.
6. Review dynamic updates, menus, dialogs and validation errors.
7. Record findings, affected routes, evidence and remediation in the issue register.

Automated scans are useful but do not establish WCAG conformance by themselves. Manual review is required.
