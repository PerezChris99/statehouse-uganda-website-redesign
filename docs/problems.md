# Problems register

## APP-001 — Static frontend did not meet specified stack
- Priority: P0.
- Root cause: Initial delivery used standalone HTML/CSS/JS rather than React/Vite/JSX.
- Fix in progress: Replace root app with React 18/Vite JSX, React Router, Zustand, i18next and layered CSS.
- Re-audit: Core React entry, shell, home page, dynamic route renderer and design system added. Dependency install, runtime tests, browser tests and full route completion remain unverified. Keep open until those checks pass.

## APP-002 — Missing verified official content export
- Priority: P1.
- Root cause: No complete current sitemap, WordPress export, verified biography/Cabinet data or licensed media bundle in repository.
- Mitigation: Withhold fabricated records and statistics; document source verification as a release dependency.