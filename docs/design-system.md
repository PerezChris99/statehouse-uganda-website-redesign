# Design system

## Design character

Ceremonial modernism: composed, formal, readable and restrained. The interface uses editorial typography, architectural spacing and a measured Ugandan colour accent. It avoids campaign-style language, glossy startup effects and unapproved official imagery.

## Colour system

All colour values are defined in `src/styles/tokens.css`; components should consume semantic tokens rather than hard-code surface or text colours.

| Token | Light theme | Dark theme | Purpose |
|---|---|---|---|
| `--sh-ivory` | `#F7F6F1` | `#0E1711` | Page canvas |
| `--sh-paper` | `#FFFFFF` | `#17231B` | Cards, dialogs and raised surfaces |
| `--sh-paper-muted` | `#EEEFE8` | `#1D2B22` | Alternate sections |
| `--sh-ink` | `#19271F` | `#EDF3ED` | Primary text |
| `--sh-muted` | `#59685E` | `#B5C2B8` | Secondary text |
| `--sh-border` | `#D8DED6` | `#3A4B40` | Dividers and card borders |
| `--sh-control-border` | `#829188` | `#63776A` | Visible form-field boundaries |
| `--sh-lake-blue` | `#145D78` | `#91CBE5` | Links and primary controls |
| `--sh-charcoal` | `#17241C` | `#101A14` | Utility and primary navigation |
| `--sh-dark-surface` | `#13231A` | `#0A130E` | Hero and directory bands |
| `--sh-footer` | `#101A14` | `#090F0B` | Footer |
| `--sh-flag-yellow` | `#FCDC04` | `#FCDC04` | National highlight, with dark text |

The dark theme changes both foreground and background tokens, not just the page background. Inverse text and button foreground tokens are separate so navigation, hero, footer and primary controls remain legible in either theme. High-contrast overrides are defined independently.

The theme preference supports **System**, **Light** and **Dark**. It is persisted locally, validated when restored, applied before the page stylesheet to avoid a light-theme flash, and can be changed from the masthead or the display preferences panel. If browser storage is unavailable, the system preference is used.

Official symbols are never recoloured. No generated or unlicensed portrait is used. The hero uses abstract CSS geometry until an approved image package and written reuse permissions are supplied.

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
- Mobile navigation wraps into a vertical menu; controls and cookie consent reserve space for safe-area insets and each other.
- The demonstration ribbon stays in document flow instead of covering page content.

## CSS architecture

`src/styles/index.css` declares cascade layers: reset, tokens, base, layout, components and utilities. Component-level styles use CSS Modules where local scoping improves maintainability (for example, `DataTable.module.css`). Hand-written CSS remains the source of truth. No Tailwind, UI framework or CSS-in-JS.

## Motion

- Hero crossfade: 7,000ms per image, 900ms opacity transition and scale from 1 to 1.03; it only runs when exactly five rights-approved images exist.
- Pause when off-screen or tab-hidden.
- Without approved photographs, a CSS-only abstract treatment provides visual depth without implying an official emblem or depicting a public figure.
- Reduced-motion users receive a static hero treatment.
- Card entrance and hover motion is subtle and disabled for reduced-motion users.
- Scroll reveal uses CSS scroll-driven animation where supported.
- Article reading progress is a simple progress indicator.
- No carousel dots, counter, pause button or arrows.

## Responsive and accessibility rules

- 320px minimum supported viewport.
- Visible focus, semantic landmarks, keyboard menus, reduced-motion, forced-colours and high-contrast preferences.
- Text-size changes, theme selection and reset controls remain keyboard operable.
- The cookie banner reserves space for the fixed accessibility launcher on narrow screens; the demonstration ribbon is not fixed.
- WCAG 2.2 AA is a target, not a conformance claim; contrast measurements, browser checks and manual assistive-technology review remain pending.
