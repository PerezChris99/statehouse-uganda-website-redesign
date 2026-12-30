# Design system

## Design character

Institutional editorial design: formal, accessible, composed and restrained. The interface is light-only. It uses a whitesmoke canvas, white surfaces, black typography and black utility/navigation bands, with yellow reserved for important actions and highlights. The design avoids campaign-style language, decorative official-looking emblems and synthetic state imagery.

## Colour system

All colour values are defined in `src/styles/tokens.css`. Components should use semantic tokens for page surfaces, text, borders and controls. The entire document forces `color-scheme: light`; persisted system preferences and dark OS settings do not switch the site to a dark palette.

| Token | Value | Purpose |
|---|---|---|
| `--sh-ivory` | `#F5F5F5` | Whitesmoke page canvas |
| `--sh-paper` | `#FFFFFF` | Cards, dialogs and raised surfaces |
| `--sh-paper-muted` | `#EDEDED` | Alternate sections |
| `--sh-ink` | `#111111` | Primary text |
| `--sh-muted` | `#4B4B4B` | Secondary text |
| `--sh-border` | `#D0D0D0` | Dividers and card borders |
| `--sh-control-border` | `#666666` | Form-field boundaries |
| `--sh-charcoal` | `#080808` | Utility, navigation and footer |
| `--sh-flag-yellow` | `#FCDC04` | Primary actions and highlights |
| `--sh-focus` | `#000000` | Keyboard focus |

High-contrast overrides remain available through the accessibility panel. Text size and link underline preferences persist locally. There is no theme selector or theme toggle.

## Official symbols and imagery

No flag, Coat of Arms, official State House logo or redrawn seal is used. The National Flag and Armorial Ensigns Act restricts unauthorised business/professional use where it can imply official authority. Use of either symbol in this concept is withheld pending written authority and legal review. See [Brand, symbols and imagery](brand-and-symbols.md).

The homepage uses a community-contributed CC BY-SA 4.0 photograph of State House Nakasero, clearly identified as third-party photography rather than an official State House/PPU communication. Documentary photographs of Kampala and Queen Elizabeth National Park are also attributed and link to their original file records and licence terms. No AI-generated or stock political portraits are used.

## Typography

- Editorial headlines, mission/vision and quoted material: Source Serif 4.
- Interface and body: DM Sans.
- Luganda/Kiswahili fallback: Noto Sans.
- Display sizing uses `clamp()`; text scale is adjustable through the accessibility toolbar.
- Remote Google Fonts are currently used; see [credits](credits.md) and [privacy](../PRIVACY.md).

## Layout

- Content maximum width: 1280px.
- Responsive gutter: CSS custom property `--sh-gutter`.
- Full-width utility, masthead and navigation bands.
- Two-column content pages with a related-information aside.
- Data tables scroll horizontally inside a labelled wrapper on narrow viewports.
- Layout uses CSS Grid and Flexbox.
- Mobile navigation collapses into a vertical menu; controls and cookie consent reserve space for safe-area insets and each other.
- The demonstration ribbon stays in document flow instead of covering page content.
- Hero photograph uses a split text/image layout on desktop and stacks on mobile.

## CSS architecture

`src/styles/index.css` declares cascade layers: reset, tokens, base, layout, components and utilities. Component-level styles use CSS Modules where local scoping improves maintainability. Hand-written CSS remains the source of truth.

## Motion

- Hero text uses a restrained entrance animation.
- Reduced-motion users receive a static treatment.
- Card hover motion is subtle and disabled for reduced-motion users.
- No auto-advancing carousel is used on the homepage.

## Responsive and accessibility rules

- 320px minimum supported viewport.
- Visible focus, semantic landmarks, keyboard menus, reduced-motion, forced-colours and high-contrast preferences.
- Text-size changes, contrast and underline controls remain keyboard operable.
- The cookie banner reserves space for the fixed accessibility launcher on narrow screens; the demonstration ribbon is not fixed.
- WCAG 2.2 AA is a target, not a conformance claim; browser and manual assistive-technology checks remain required.
