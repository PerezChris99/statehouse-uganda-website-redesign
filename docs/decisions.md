# Decisions

## ADR-002 — React/Vite frontend
**Status:** Accepted · **Date:** 30 December 2026

The application uses React 18, JavaScript JSX, Vite 8 and React Router 6. Zustand manages interface preferences and saved state. i18next/react-i18next manages en/lg/sw resources. CSS is handwritten with cascade layers, tokens, responsive rules, container queries and CSS Modules. No TypeScript, Tailwind, UI library, CSS-in-JS, Redux or CI workflows.

## ADR-003 — Verify before publishing
Do not fabricate official people, Cabinet records, historical data, legislation, speeches, statistics, initiative outcomes, PPU content or media. Empty states are preferable to false official records.

## ADR-004 — Demo data only
Every fixture response is marked `isDemo: true` and includes `source` and `lastUpdated`. Contact and protocol POST routes refuse the request and never store or transmit data.

## ADR-005 — Netlify static hosting with separate mock API
The React app is pre-rendered and hosted as a static Netlify site. FastAPI is a separate service. Its origin must be added explicitly to Netlify CSP and FastAPI CORS when selected. Do not deploy or point at a placeholder API host.

## ADR-006 — No CI pipeline
The owner explicitly requested no CI pipeline. Tests are run manually and evidence is recorded. A merge or an empty GitHub checks panel is not a test result.

## ADR-007 — Do not claim official government identity in schema
The website is an independent concept. Use WebSite and WebPage structured data for the concept only; do not use GovernmentOrganization or OfficialService schemas that could imply a government relationship.

## ADR-008 — No public indexing before approval
Netlify output retains noindex/nofollow and robots disallow until the owner authorises public indexing after the legal, rights, source and content gates pass.
