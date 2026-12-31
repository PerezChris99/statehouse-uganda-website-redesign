# Information architecture

## Design objective

This concept reorganises the official State House information into a smaller set of clear destinations while keeping the complete public-facing subject matter reachable. The primary source of truth is https://statehouse.go.ug/. Source review date: 31 December 2026.

The concept is independent, not commissioned or endorsed. It links to original official records for current information, does not present mock records as official, and does not provide government transactions.

## Primary navigation

Six destinations replace the original long menu:

1. **The Presidency** — President, Vice President and First Lady.
2. **State House** — overview, history, administration and past presidents.
3. **Government** — Cabinet, Prime Minister, Constitution, Assented Bills and the three arms of government.
4. **National Direction** — national priorities and Presidential initiatives.
5. **Media Centre** — news, speeches, statements, press releases, photos and videos.
6. **Public Information** — contact, protocol, charter, service standards, strategic plan and FAQs.

Search, language selection, accessibility preferences, contact and the independent-concept notice remain available from the shell. All legacy concept URLs remain in the route catalogue so existing links can continue to resolve.

## Page inventory

| Destination | Pages and content |
|---|---|
| The Presidency | President, Vice President, First Lady, constitutional context |
| State House | Overview, history, administration, past presidents, published functions and administrative units |
| Government | Institutional Atlas, Cabinet, Prime Minister, Constitution, Assented Bills, Executive, Legislature, Judiciary |
| National Direction | NDP IV, Uganda Vision 2040, Tenfold Growth, source-labelled party manifesto, Presidential Initiatives directory |
| Media Centre | News, speeches, statements, press releases, photos, videos, category and article templates |
| Public Information | Searchable Public Documents index, contact, protocol, Client Charter, Service Delivery Standards, Strategic Plan III, FAQs, sitemap |
| Legal | Privacy, terms, cookies, accessibility, copyright, disclaimer, data protection and official-site verification |

The route catalogue is src/routes.js. Institutional page compositions are in src/pages/InstitutionalPages.jsx; page rendering and legacy route handling are in src/pages/RoutePage.jsx.

## Reusable page patterns

- **Institutional hub:** a short lead, clear links to child pages and a source panel.
- **Institutional detail:** structured sections, key facts, related routes and a direct source.
- **People/profile:** role and biography from an official source; no portrait until rights are recorded.
- **Government directory:** current roster / official document, dated and source-linked.
- **Public register:** exact source title, identifier, publication date, status and authoritative attachment.
- **Media archive:** By PPU, original publication date, source and rights metadata for each record.
- **Gallery:** authentic media, source, credit, licence, alt text and caption/transcript.
- **Document reference:** concise description and link to the original official document.

## Editorial treatment

The homepage leads with the ten-image Uganda editorial carousel, then presents direct access to the six primary destinations, institutional mandate, selected source-linked PPU headlines, national frameworks, published documents and verified contact information.

The carousel crossfades automatically every seven seconds when motion is permitted. It has no visible play/pause button, dots, arrows or numeric counter. The global accessibility panel provides the motion-pause preference. Rotation pauses for reduced-motion users, when the preference is enabled, when the page is hidden, when the hero is outside the viewport, and while pointer hover or keyboard focus is within the hero. Every slide retains alternative text and source/licence attribution.

## Content provenance

Every time-sensitive record must carry:
- exact original source URL;
- publisher / owner;
- original publication date, when available;
- last checked date;
- rights / licence basis for any media;
- next review trigger.

A source panel is an entry point, not proof that all surrounding summary text remains current. Cabinet composition, appointments, biographies, officeholders, plans and programme progress must be re-checked against the latest official source before production use.

## Deliberate omissions

The old website’s injected external spam links are not reproduced. They do not form part of State House content. The concept also excludes operational security details, unapproved Coat of Arms / flag use, synthetic portraits, non-public contact information, personal data collection, payments, appointment booking and citizen case workflows.

## Information architecture ownership

Keep this document, src/routes.js, the route inventory and the sitemap page aligned in the same commit. A route is not evidence that authoritative current content exists for that page.

## Focused discovery tools

- `/the-government/institutional-atlas` explains the Executive, Legislature and Judiciary through a navigable diagram and text equivalent. State House support is shown separately.
- `/the-state-house/history` includes a filterable History Explorer. Its default chronology contains only the four source-described entries already present in the history content.
- `/public-information/documents` indexes the Client Charter, Service Delivery Standards, Strategic Plan III and Constitution reference page already recorded in the repository. Search and filters run locally; each record links to its original publisher page. The concept does not host or preview files.
