# Performance targets and measurement

## Targets from the project specification

- Lighthouse performance: at least 95 on home, a speech page, Cabinet, Media Centre, Contact and a legal page.
- LCP: at most 2.0 seconds on representative mobile/3G conditions.
- CLS: at most 0.05.
- INP: at most 200ms.
- Initial JavaScript: at most 150KB gzip.
- Initial CSS: at most 40KB gzip.
- No third-party script on the critical path.
- Route templates should be split where bundle analysis shows a benefit; below-the-fold imagery should lazy load.

## Implemented foundations

- Vite production build and static pre-render are configured.
- React vendor chunk is separated.
- Hero images are not loaded until five approved slides are supplied.
- Gallery images lazy load and videos use preload=none.
- No tracking or advertising scripts are included.
- CSS prefers responsive layout and system-level reduced motion.

## Current measurement status

No production build, deployed preview, Lighthouse run, bundle analyser report, Web Vitals trace or screenshot set has been run in this environment. All numerical targets remain **not measured**, not passed.

## Before closing the performance gate

Run Lighthouse at 320/768/1440 and the requested six representative page classes. Record device, connection throttle, browser, commit, scores, LCP/CLS/INP, transfer sizes and fixes in `docs/qa.md`.
