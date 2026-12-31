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
