# Responsive audit and remediation — 31 December 2026

## Scope

This audit covers the route source of truth in `src/routes.js`: every static route plus representative values for each parameterised route pattern. It also covers shared shell/navigation, route content templates, overview cards, data tables, galleries, document filters, forms, the constitutional atlas, page headers and the footer.

The automated browser regression matrix is defined at:

- `tests/e2e/responsive-audit.spec.js`

The matrix tests CSS viewport widths of **320, 360, 375, 390, 430, 768, 820, 1024, 1280 and 1440 pixels**. It measures document/body scroll width and visible element bounds. It also checks that the three primary institutional overview pages use two columns at 390px and a single column at 320px.

## Findings

### P1 — Overview tile grids collapsed into tall single-column layouts on phones

The late `@media (max-width: 760px)` block in `src/styles/premium-refinement.css` set the Presidency, State House, Administration and Government-related record grids to `minmax(0, 1fr)`. That rule overrode earlier two-column tablet styles. Other shared card grids were also changed to one column at 620px and 580px in the institutional and layout sheets.

This was the principal cause of the long, vertically stacked overview cards reported by the user.

### P1 — Route-specific desktop grid declarations were difficult to override consistently

The primary overview pages have route-qualified selectors that deliberately set three desktop columns. Their specificity is higher than generic component selectors, so changing only the general mobile rules would not reliably fix every overview. The new responsive sheet is imported last and uses matching route-aware specificity for the mobile/tablet grid rules.

### Responsive exceptions retained intentionally

- Long-form editorial content, FAQs, legal text, timelines and the sitemap remain single-column where that improves reading.
- Data tables remain data tables. They are contained in horizontal scroll regions rather than being compressed into unreadable columns or widening the document.
- Document archive filters collapse progressively; the search field spans the full row on phone widths.
- The constitutional atlas keeps its sequential explanatory layout at narrow sizes rather than squeezing three detailed branches into unreadable mini-cards.
- The mobile navigation dock remains fixed to the viewport bottom; the existing desktop/mobile hero motion and reduced-motion preferences are not changed.

## Changes made

- Added `src/styles/responsive-audit.css`, imported after the existing refinement styles so mobile grid rules win the existing cascade.
- Kept institutional overview cards, feature tiles, access cards, direction tiles, document shortcuts, constitutional reference cards, image-story tiles and galleries in two columns from 341px through 760px.
- Kept the primary institutional overview card grids and applicable record grids two-up through 760px, including route-qualified layouts.
- Reserved one-column fallback for widths at or below 340px and for long-form layouts.
- Added mobile card sizing, text wrapping, min-width safeguards, responsive document filters, contained table scrolling and media bounds.
- Added Playwright coverage for the complete route inventory, representative parameterised routes, all ten viewport widths and the expected overview grid counts.

## Verification status

The responsive source changes and regression tests have been committed on the `perez` branch for preview validation. The GitHub-connected editing session did not provide a local Node dependency environment or a checked-out repository, so the Playwright matrix, Vitest, ESLint and Stylelint commands were **not executed in this session**. A successful Netlify build, when reported, verifies the production bundle/prerender only; it does not substitute for running these browser tests.

No real iOS Safari or Android Chrome device pass, manual screenshot comparison, touch/orientation check, or assistive-technology review is claimed here. Those remain explicit verification items.


## Follow-up responsive specificity and regression audit — 31 December 2026

### Additional finding
- The Constitutional overview contains a three-tile Article reference grid. Its route-qualified mobile rule in `premium-refinement.css` had higher selector specificity than the first responsive audit's generic two-column rule. That meant it could remain one column on ordinary phone widths even while the other overview grids had been corrected.

### Changes
- Added the route-aware `.route-content[data-route] .constitutional-reference-grid` selector to both responsive breakpoints. Reference tiles now follow the same rule as the other overview cards: two columns above 340px and one column at 340px and below.
- Marked the two intentionally horizontally scrollable data-table wrappers with `data-scroll-region="table"`. The regression audit now exempts only descendants of these explicit table scrollers; generic `overflow:hidden`, `clip` or `auto` ancestors no longer conceal a page overflow defect.
- Expanded the Playwright width matrix to 13 widths (320–1920px), added checks for all main overview route families, fixed mobile-dock geometry and large root text scaling, and retained representative parameterised route coverage.

### Verification status
- These changes are committed to the `perez` branch for deploy-preview review.
- The available Netlify Agent Runner cannot be used on this account plan/credit state, and the connected GitHub editing tools do not provide a local Node/browser runtime. The revised Playwright matrix, Vitest, ESLint and Stylelint have **not been executed** in this session.
- A successful deploy preview, if obtained, verifies Vite build/prerender/publishing only. It does not establish Playwright pass status or real iOS Safari/Android Chrome rendering. Those remain unverified and are not marked as passed.
