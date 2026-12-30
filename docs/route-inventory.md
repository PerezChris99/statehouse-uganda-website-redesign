# Implemented route inventory

The authoritative machine-readable catalogue is `src/routes.js`. The list below mirrors the supplied route inventory. Static routes are pre-rendered during the Vite build; parameterised routes are rendered as demonstration detail templates.

## Country and State House
- `/` — Home
- `/about-uganda` — About Uganda
- `/the-state-house` — State House hub
- `/the-state-house/overview` — Overview
- `/the-state-house/history` — History
- `/the-state-house/past-presidents` — Past Presidents index
- `/the-state-house/past-presidents/:slug` — Past President detail
- `/the-state-house/administration` — Administration

## Presidency
- `/the-president`
- `/the-vice-president`
- `/the-first-lady`

Biographies and portraits remain withheld until official biography sources and media rights are verified.

## Government
- `/the-government`
- `/the-government/cabinet`
- `/the-government/prime-minister`
- `/the-government/constitution`
- `/the-government/assented-bills`
- `/the-government/assented-bills/:slug`
- `/the-government/executive`
- `/the-government/judiciary`
- `/the-government/legislature`

Cabinet and Assented Bills tables only render records explicitly marked verified and carrying a source URL. Current fixtures are empty.

## Priorities and initiatives
- `/national-priorities`
- `/presidential-initiatives`
- `/presidential-initiatives/:slug`
- `/state-house-anti-corruption-unit`

No initiative progress, beneficiary numbers or outcomes are fabricated.

## Media Centre
- `/media-centre`
- `/media-centre/news`
- `/media-centre/speeches`
- `/media-centre/presidential-statements`
- `/media-centre/press-releases`
- `/media-centre/photos`
- `/media-centre/videos`
- `/media-centre/category/:slug`
- `/media-centre/:type/:slug`

Articles require By PPU, original date, authoritative source and approved reuse rights. Photographs/videos require authentic files, source, caption, credit, alternative text and reuse permission. Videos require captions or a transcript.

## Services and public information
- `/contact-us`
- `/contact-us/protocol`
- `/client-charter`
- `/service-delivery-standards`
- `/strategic-development-plan`
- `/faqs`
- `/sitemap`
- `/search`

Contact and protocol demo controls are disabled. No submission is accepted, transmitted or stored.

## Legal
- `/legal/privacy`
- `/legal/terms`
- `/legal/cookies`
- `/legal/accessibility`
- `/legal/copyright`
- `/legal/disclaimer`
- `/legal/data-protection`
- `/legal/verify-official-site`

The sitemap page displays the static route inventory and labels dynamic detail templates. Route presence is not a claim that verified official content is available for every route.
