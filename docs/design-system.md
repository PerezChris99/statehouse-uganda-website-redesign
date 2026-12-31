# Design system

## Design character

The visual language is editorial and institutional: quiet confidence, disciplined typography, deliberate whitespace, documentary photography and strong reading contrast. It should feel considered rather than decorative.

The interface uses a warm ivory canvas, off-white paper surfaces, near-black typography, a deep red accent and a small amount of warm yellow. Red and yellow are interface accents only. This is not an official identity system and must not be presented as a literal reproduction of the National Flag.

Avoid:
- Generic gradients, neon glows and indiscriminate glass effects on every surface.
- Excessive rounded cards, floating pills, decorative icon grids and gratuitous shadows.
- Scroll-jacking, exaggerated parallax, or motion that competes with reading.

Glassmorphism is used selectively: a translucent dark panel over the photographic hero, lightly frosted navigation and overlays, and low-opacity reading surfaces. Keep text contrast stable. High-contrast, reduced-transparency and reduced-motion settings must remain usable.
- Repeated labels, filler copy, fake data, stock imagery presented as official media, and decorative components without a clear information purpose.

## Colour system

All design values are defined in `src/styles/tokens.css`.

| Token | Value | Purpose |
|---|---|---|
| `--sh-ivory` | `#F5F2EA` | Warm page canvas |
| `--sh-paper` | `#FFFEFA` | Primary reading surface |
| `--sh-paper-muted` | `#EBE5DA` | Alternate surface |
| `--sh-ink` | `#171614` | Main text |
| `--sh-muted` | `#514D47` | Secondary text |
| `--sh-border` | `#D6CFC3` | Quiet separators |
| `--sh-charcoal` | `#11100F` | Header, navigation and dark panels |
| `--sh-flag-yellow` | `#FCDC04` | Restrained warm highlight |
| `--sh-accent-red` | `#A52130` | Editorial accent, links and focus |
| `--sh-accent-gold` | `#80600A` | Supporting text on pale surfaces |

The palette prioritises readable foreground/background combinations. Yellow is not used for small text on pale surfaces. Red is not used as low-contrast decoration. Dark panels use off-white text; small secondary copy remains legible.

High-contrast, text-size and link-underline preferences remain available. The interface is light-only. The operating system's dark preference does not switch the site to an unreviewed dark palette.

## Typography

- Display: system serif stack led by Iowan Old Style / Baskerville / Palatino / Georgia.
- Body and interface: system sans-serif stack led by Aptos / Segoe UI / Helvetica Neue / Arial.
- Use size and weight to establish hierarchy; avoid uppercase labels for every component.
- Keep body copy at comfortable reading sizes and line heights. Do not use thin weights for utility text.
- No third-party font service is loaded by default. This reduces an external request and removes the font provider from the content-security-policy allowlist.

## Homepage and hero

The homepage uses distinct, content-led sections: full-bleed photographic hero; primary information directory; institutional mandate and vision/mission; source-linked PPU publications; national direction; public documents and verified contact information.

The hero copy is centred in a full-width editorial composition. Each supporting sentence occupies its own line. The hero uses seven approved State House and presidential-activity photographs and crossfades every five seconds when motion is allowed. There are no visible play controls, slide dots, arrows or image counter. The global motion preference and reduced-motion setting remain respected. Each active image retains alternative text, publisher/photographer, source and licence attribution.

Automatic changes pause when the visitor requests reduced motion, the tab is hidden, the hero is outside the viewport, the pointer is over the hero, keyboard focus enters the carousel or the global motion pause is enabled. Only the active and adjacent image elements are requested. On desktop, the current hero photograph uses fixed background attachment so it appears stationary while the page moves over it. On smaller screens, a semantic image remains visible and uses a more restrained scroll-linked transform. Article, gallery, Cabinet and other editorial images share the progressive CSS scroll-timeline effect. Unsupported browsers retain standard image rendering. The feature never alters page scroll position and is disabled by both the global pause setting and reduced-motion preferences.

## Viewport and responsive rules

- Header, hero and information panels use viewport-aware sizing where it improves first-screen orientation.
- A minimum height is a floor, not a fixed height: sections may grow to fit text, translation, larger text preferences and narrow widths.
- At tablet/mobile breakpoints, layout becomes natural document flow. Do not impose fixed heights or nested scroll regions on homepage sections.
- Common mobile widths, landscape phones, tablets, laptops and wide desktops must not create horizontal page overflow.
- Text is allowed to wrap. Grid children use `min-width: 0`; images use responsive sizing and intentional crops.
- No content is hidden to achieve a one-screen appearance. On short or narrow screens, vertical page scrolling is expected; the objective is that each section is composed as a complete viewport-level panel where the available space permits it.

## Interaction and accessibility

- Semantic landmarks, descriptive headings, keyboard-operable navigation and visible focus are required.
- Controls must have accessible names and visible focus states.
- Reduced-motion preferences disable parallax and automatic image transitions. A global accessibility preference also pauses the image sequence and scroll-linked effects.
- Never use scroll-jacking or require pointer hover for essential information.
- The hero has no visible carousel controls; its pause mechanism is available from the global accessibility panel.
- WCAG 2.2 AA is a target, not a conformance statement. Automated checks and manual assistive-technology review are still required.

## CSS architecture

The stylesheet uses hand-authored CSS and cascade layers declared in `src/styles/index.css`: reset, tokens, base, layout, components and utilities. New presentation rules should extend these systems rather than introducing a competing UI framework or isolated inline styles.

## Ordered component stylesheet modules

The former append-only component stylesheet is no longer imported. Its rules now live in ordered files under `src/styles/components/`; `src/styles/index.css` is the single import manifest. The original cascade-layer order is intentionally preserved so reorganising the files does not silently alter existing page treatments:

- `shell-and-controls.css` and `shared-surfaces.css` — header, navigation, controls, overlays and common surfaces.
- `heritage-and-editorial.css`, `palette.css` and `media-and-collections.css` — existing hero treatments, palette refinements, media, article, archive and collection patterns.
- `homepage.css`, `accessibility-and-contrast.css` and `institutional-pages.css` — homepage composition, accessibility states, institutional cards, source panels and histories.
- `editorial-refinements.css` — the final editorial refinement layer retained after the earlier component rules.
- `experience.css` and `strategy.css` — hero/parallax/glass behaviour and the Civic Atlas feature systems.
- `slide-attribution.css` — the final unlayered attribution-link interaction rule.

This is a structural modularisation, not a claim that every repeated legacy selector has been property-level deduplicated. Some earlier and later selector definitions remain as documented cascade refinements because their visual precedence has not yet been validated with desktop/tablet/mobile screenshots. Complete that cleanup only with rendered regression evidence; do not remove an override solely because its selector appears elsewhere.

## Civic Atlas page systems

- **Institutional Atlas:** an explanatory three-arm map, a text-equivalent summary, source references and a separate State House support note. State House is not presented as a fourth arm.
- **History Explorer:** a filterable chronology limited to the four historical entries already present on the State House history page. The all-events chronology renders by default.
- **Public Documents:** local search and type/period filters over four publisher references already present in the repository. The archive hosts no files and invents no publication dates or download links.
- **Distinct compositions:** profile, institutional, government-arm, media, history and document patterns have separate semantic page classes and responsive layouts. Existing approved imagery keeps its recorded credit and alternative text.

## Compact navigation and iPhone-first mobile dock

The desktop header uses one compact masthead: the independent-concept notice, language selector, telephone and contact link share the wordmark row. The former full-width utility strip is removed. The desktop navigation remains a separate row below it.

The header owns a high stacking context above page content, and its desktop dropdowns are positioned inside that context with an opaque fallback and controlled overflow. This prevents page-level hero isolation from painting above open menus.

At viewport widths of 900px and below, the desktop navigation is hidden and replaced by a fixed, five-item iPhone-style dock: Home, Presidency, State House, Government and More. More opens a scrollable, grouped directory containing all top-level sections and sub-links, plus search, language, contact, sitemap and accessibility routes. The dock respects iOS safe-area insets, remains fixed during page scroll and reserves bottom page space so content is not obscured. Reduced-transparency and forced-colours fallbacks are provided.

The homepage hero links use a translucent water-glass treatment with a refractive edge, restrained inner highlight and crisp focus ring. Other calls to action use the editorial square-edge treatment and underlined text links rather than repeated filled-pill buttons.


## Premium institutional refinement — 31 December 2026

The desktop masthead and primary navigation are composed as one continuous institutional surface. The palette blends deep blue/teal, ink, warm stone and restrained gold with a small red accent reserved for emphasis. Avoid generic neon gradients, oversized pill controls and repeated card grids. Use editorial hierarchy, asymmetric compositions, source-led information and whitespace to distinguish page categories.

The homepage slideshow contains seven source-attributed Wikimedia Commons images selected for State House and presidential context. Its current slide is derived from a persisted localStorage cycle anchor at a five-second interval; the sequence remains continuous across refreshes and browser restarts. No slide counter, dots or manual carousel controls are displayed. Respect reduced-motion and global motion preferences.

The footer uses a dark institutional surface, grouped navigation, source/contact references, legal routes and a "Designed by Perez" link that opens in a new tab. The portfolio URL is not printed in the footer.

Small-screen layout retains the fixed iPhone-style bottom dock and safe-area spacing. Use fluid grids, min-width:0, responsive tables, wrapping long URLs, single-column form layouts and reduced-motion/forced-colour fallbacks. Visual verification is still required at real device widths before describing the site as fully responsive or accessible.

## Institutional blue and State House hero imagery — 31 December 2026

The primary blue is the exact deep blue used by the homepage Institution / mandate section: #102B3E. Do not introduce brighter generic blues for navigation, primary links or document actions. Official-source buttons use this blue with white type and a restrained gold lower rule.

The homepage hero is limited to State House Nakasero photographs, documented official/presidential activity at State House Entebbe, and the Uganda-hosted Third South Summit. The source metadata in src/data/heroSlides.js records author, source, licence and contextual date. The Nakasero images are Wikimedia Commons files delivered at 2,560px wide from original 7,936–8,256px photographs under CC BY-SA 4.0. The activity photographs are CC0 1.0 and GODL-India; the summit image is CC BY 4.0 from the President's Office, Maldives. Keep source links and licence links visible in the hero caption, and do not imply that community or foreign-government images are official State House/PPU assets.

Hero content backing uses a radial, feathered glass effect without a rectangular outline. Do not show the slide dots or slide counter. Hero CTAs remain on their existing water-glass treatment.

Search opens through a body-level portal and overlays the page rather than occupying layout space. The desktop footer uses fixed category columns across the full container width; fewer columns are permitted only at tablet and phone breakpoints.