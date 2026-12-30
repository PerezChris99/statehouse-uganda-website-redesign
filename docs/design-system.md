# Design system

## Design character

Ceremonial modernism: composed, formal, readable and restrained. No neon, glossy startup gradients, parallax spectacle, bouncing transitions or campaign-style language. The Presidency is an institution, not a brand campaign.

## Colour tokens

Light theme tokens are defined only in `src/styles/tokens.css`:
- Ink: `#111111`
- Charcoal: `#1E1E1E`
- Ivory: `#F7F3EA`
- Paper: `#FFFFFF`
- Muted: `#5B5B5B`
- Border: `#D9D2C3`
- National yellow: `#FCDC04`
- National red: `#D90000`
- Crane green: `#1B6B3A`
- Lake blue: `#0B5D8A`

Dark theme and high-contrast variants are also declared there. National yellow is a highlight with dark text, never small yellow text on white. Red is used sparingly for institutional rules and urgent status. Official symbols are never recoloured.

## Typography

- Editorial headlines, mission/vision and quoted material: Source Serif 4.
- Interface and body: DM Sans.
- Luganda/Kiswahili fallback: Noto Sans.
- Display sizing uses `clamp()`; text scale is adjustable through the accessibility toolbar.
- Remote Google Fonts are currently used; see [credits](credits.md) and [privacy](../PRIVACY.md). A future public release should evaluate self-hosting and license records.

## Layout

- Content maximum width: 1280px.
- Responsive gutter: CSS custom property `--sh-gutter`.
- Full-width utility, masthead and navigation bands.
- Two-column content pages with a related-information aside.
- Data tables scroll horizontally inside a labelled wrapper on narrow viewports.
- Layout uses CSS Grid, Flexbox and container-query rules.

## CSS architecture

`src/styles/index.css` declares cascade layers: reset, tokens, base, layout, components and utilities. Component-level styles use CSS Modules where local scoping improves maintainability (for example, `DataTable.module.css`). Hand-written CSS remains the source of truth. No Tailwind, UI framework or CSS-in-JS.

## Motion

- Hero crossfade: 7,000ms per image, 900ms opacity transition and scale from 1 to 1.03; it only runs when exactly five rights-approved images exist.
- Pause when off-screen or tab-hidden.
- Reduced-motion users receive a static hero frame.
- Scroll reveal uses CSS scroll-driven animation where supported.
- Article reading progress is a simple progress indicator.
- No carousel dots, counter, pause button or arrows.

## Responsive and accessibility rules

- 320px minimum supported viewport.
- Visible focus, semantic landmarks, keyboard menus, reduced-motion, forced-colours and high-contrast preferences.
- WCAG 2.2 AA is a target, not a conformance claim; manual checks are pending.
