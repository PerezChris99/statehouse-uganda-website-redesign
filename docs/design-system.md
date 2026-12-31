# Design system

## Design character

Institutional editorial design with high-end tourism photography: formal, composed, accessible and visually confident. The site is light-only. It uses a whitesmoke canvas, white reading surfaces, black typography and navigation, and restrained yellow highlights. Documentary photography provides richness; it is not used to simulate official identity.

## Colour system

All colour values are defined in src/styles/tokens.css. The document forces color-scheme: light; a visitor's dark OS preference does not change the interface.

| Token | Value | Purpose |
|---|---|---|
| --sh-ivory | #F5F5F5 | Whitesmoke page canvas |
| --sh-paper | #FFFFFF | Cards, dialogs and raised surfaces |
| --sh-paper-muted | #EDEDED | Alternate sections |
| --sh-ink | #111111 | Primary text |
| --sh-muted | #4B4B4B | Secondary text |
| --sh-border | #D0D0D0 | Dividers and card borders |
| --sh-control-border | #666666 | Form-field boundaries |
| --sh-charcoal | #080808 | Utility, navigation and footer |
| --sh-flag-yellow | #FCDC04 | Primary actions and highlights |
| --sh-focus | #000000 | Keyboard focus |

Pale surfaces use near-black headings and body text. Secondary copy uses a dark neutral rather than low-opacity grey. Links on pale surfaces remain dark and underlined; yellow is not used as body text on whitesmoke. Dark black panels use white text and yellow accents.

High-contrast overrides remain available through the accessibility panel. Text size and link underline preferences persist locally. There is no theme selector or theme toggle.

## Homepage and hero slideshow

The homepage follows this order: ten-image Uganda hero; six primary information destinations; institutional mandate and vision/mission; selected source-linked PPU publications; national direction; public documents; verified contact details; concept/legal notice.

The hero slideshow contains exactly ten real Wikimedia Commons photographs with direct attribution, source and licence links. It rotates every seven seconds, uses a restrained crossfade and responsive crop, and provides previous/next, pause/resume and direct slide controls. It stops auto-advancing when:
- the visitor pauses it;
- the browser requests reduced motion;
- the document is hidden;
- the carousel is outside the viewport.

The first image loads eagerly with high priority; the other images are lazy loaded. No State House/PPU event photos, portraits or synthetic depictions of public figures are used. The State House building photograph is a community-contributed image and is labelled as such.

## Official symbols and imagery

No National Flag, Coat of Arms, official State House logo or redrawn seal is used. The National Flag and Armorial Ensigns Act restricts certain business/professional uses that could imply official authority. Use of either symbol in this concept remains withheld pending written authority and legal review. See docs/brand-and-symbols.md and docs/legal-safeguards.md.

## Typography

- Editorial headlines, mission/vision and quoted material: Source Serif 4.
- Interface and body: DM Sans.
- Luganda/Kiswahili fallback: Noto Sans.
- Display sizing uses clamp(); text scale is adjustable through the accessibility toolbar.
- Remote Google Fonts are currently used; see docs/credits.md and PRIVACY.md.

## Layout and readability

- Content maximum width: 1280px.
- Responsive gutter: CSS custom property --sh-gutter.
- White/whitesmoke surfaces with clear dividers and consistent card contrast.
- Six top-level navigation categories with grouped mega-menu links.
- Mobile navigation collapses into a vertical menu.
- Institutional hub pages use a consistent source-first card system.
- Data tables scroll horizontally inside a labelled wrapper on narrow viewports.
- Cookie and accessibility controls reserve space for safe-area insets.
- The demonstration ribbon stays in document flow instead of covering page content.
- Hero photography and captions adapt to desktop, tablet and mobile without horizontal overflow.

## CSS architecture

src/styles/index.css declares cascade layers: reset, tokens, base, layout, components and utilities. Hand-authored CSS remains the source of truth.

## Responsive and accessibility rules

- 320px minimum supported viewport.
- Visible focus, semantic landmarks, keyboard menus, reduced-motion, forced-colours and high-contrast preferences.
- Text-size changes, contrast and underline controls remain keyboard operable.
- The carousel provides a pause control and responds to reduced-motion settings.
- WCAG 2.2 AA is a target, not a conformance claim; browser and manual assistive-technology checks remain required.
