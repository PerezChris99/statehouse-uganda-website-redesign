# Implemented route inventory

The machine-readable catalogue is src/routes.js. Static routes are pre-rendered during the Vite build; parameterised routes use source-verified detail templates. The top-level navigation is deliberately simplified while all legacy concept pages remain reachable.

## Primary destinations

- /the-presidency — Presidency hub
- /the-state-house — State House hub
- /the-government — Government hub
- /national-priorities — National Direction / priorities
- /presidential-initiatives — Presidential initiatives
- /media-centre — Media Centre
- /public-information — Public information hub

## Presidency

- /the-president
- /the-vice-president
- /the-first-lady

Biographical text must be attributed to the official State House profile. Current office/portfolio details require verification against the latest appointment or Cabinet record. Portraits remain withheld until the exact media source and reuse rights are approved.

## State House

- /the-state-house/overview
- /the-state-house/history
- /the-state-house/administration
- /the-state-house/past-presidents
- /the-state-house/past-presidents/:slug

The administration page shows published leadership positions and unit names, but describes units only where the official overview explains their remit. Sensitive security procedures, operational details and non-public contact details are deliberately omitted. The official Past Presidents page reviewed on 31 December 2026 did not expose a complete historical roster; the concept records that limitation instead of inventing profiles.

## Government

- /the-government/cabinet
- /the-government/prime-minister
- /the-government/constitution
- /the-government/assented-bills
- /the-government/assented-bills/:slug
- /the-government/executive
- /the-government/legislature
- /the-government/judiciary

Cabinet figures shown on the current source page are labelled as source-reported and dated; a full roster or named officeholders should not be stored without direct source records. Assented Bills remain linked to the Parliament/Gazette record.

## National direction

- /national-priorities
- /presidential-initiatives
- /presidential-initiatives/:slug
- /state-house-anti-corruption-unit

National frameworks, government plans and political-party manifestos are classified separately. No initiative progress, beneficiaries, impact figures or outcomes are fabricated.

## Media Centre

- /media-centre/news
- /media-centre/speeches
- /media-centre/presidential-statements
- /media-centre/press-releases
- /media-centre/photos
- /media-centre/videos
- /media-centre/category/:slug
- /media-centre/:type/:slug

Every article requires the original PPU byline, publication date and source URL. Every photograph/video requires rights status, author/publisher credit, caption and alt text; video also requires captions or a transcript.

## Public information

- /contact-us
- /contact-us/protocol
- /client-charter
- /service-delivery-standards
- /strategic-development-plan
- /faqs
- /about-uganda
- /sitemap
- /search

Contact and protocol demonstration controls are disabled. No submission is accepted, transmitted or stored.

## Legal

- /legal/privacy
- /legal/terms
- /legal/cookies
- /legal/accessibility
- /legal/copyright
- /legal/disclaimer
- /legal/data-protection
- /legal/verify-official-site

The sitemap page is generated from src/routes.js. Dynamic detail routes are labelled as templates rather than represented as a verified catalogue.

## Added discovery routes — 31 December 2026

| Route | Section | Purpose |
|---|---|---|
| `/the-government/institutional-atlas` | The Government | Responsive explanatory diagram and text equivalent of the three constitutional arms. |
| `/public-information/documents` | Public Information | Searchable/filterable index of the original-publisher document references already held in the repository. |

Both routes are included in the static route inventory and sitemap generation. They do not introduce a citizen transaction or personal-data workflow.
