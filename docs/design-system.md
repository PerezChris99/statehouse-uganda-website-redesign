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

The hero copy is centred in a full-width editorial composition. Each supporting sentence occupies its own line. The hero uses exactly ten approved photographs and crossfades every seven seconds when motion is allowed. There are no visible play controls, slide dots, arrows or image counter. A persistent “Pause image and parallax motion” preference is available in the global accessibility panel. Each active image retains alternative text, photographer, source and licence attribution.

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
