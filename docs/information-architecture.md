# Information architecture

## Global navigation

The primary navigation follows the specified sections:
1. Home
2. About Uganda
3. The State House
4. The President
5. The Vice President
6. The First Lady
7. The Government
8. National Priorities
9. Presidential Initiatives
10. Media Centre
11. Contact Us

The utility bar includes the concept notice, English/Luganda/Kiswahili selector, official contact number, Contact Us and Report corruption route. Search is available from the main navigation. The footer groups institutional links, public information, official contact facts, legal routes and social-channel names provided in the brief.

## Menu parents

| Parent | Child routes |
|---|---|
| The State House | Overview, History, Past Presidents, Administration |
| The Government | Cabinet, Prime Minister, Constitution, Assented Bills, Executive, Judiciary, Legislature |
| Media Centre | News, Speeches, Presidential Statements, Press Releases, Photos, Videos |
| Presidential Initiatives | Initiative list and parameterised detail route |
| Public information | Contact, Protocol, Client Charter, SDS, Strategic Plan, FAQs, Sitemap |

## Page patterns

- **PageTemplate:** institutional static pages and public information.
- **ArticleTemplate:** PPU news, speeches, statements and press releases.
- **CategoryTemplate:** date/search filters and URL-persistent pagination.
- **PastPresidentTemplate:** source-verified neutral biography.
- **BillTemplate:** source-verified assented bill.
- **InitiativeTemplate:** source-verified programme description and progress.
- **GalleryTemplate:** approved photographs and accessible official videos.
- **LegalTemplate:** legal summary, on-page contents, dated sections.
- **Government tables:** searchable Cabinet listing and sourced Assented Bills table.

All page patterns currently use no-content states when verified records are not available. No fabricated record is inserted for visual completeness.

## Route and content ownership

The route catalogue is `src/routes.js`. Shared content descriptions and supplied official facts are in `src/content.js`. API-backed collections are loaded via `src/services/api.js` and `src/hooks/useDemoResource.js`. Route data must not be added unless its source owner, date, review date and rights status can be recorded.
