# SEO and structured data

## Current implementation

- Unique route title and meta description are applied during static pre-rendering.
- Canonical URLs are emitted only when Netlify provides a deployment origin and only for non-parameterised routes.
- Open Graph and Twitter summary metadata is generated per pre-rendered page. No social image is configured because no rights-cleared image package exists.
- A sitemap is generated from static route paths when a deployment origin exists.
- Robots currently disallows crawling. The demo also has `noindex,nofollow` in the HTML shell.
- Search is local route matching plus an empty fixture-backed API index.
- All public static pages are pre-rendered; slug templates are pre-rendered as placeholder paths and do not imply that real records exist.

## Structured data and independence

The pre-renderer adds `WebSite` and `WebPage` JSON-LD. The schema intentionally does **not** use `GovernmentOrganization`, official government contact-point or official-service claims. This is a non-government concept and structured data must not imply affiliation or official ownership.

JSON-LD is inserted at build time and the exact script hash is added to the generated `_headers` Content-Security-Policy allow-list. No unsafe inline executable JavaScript is allowed.

## Deferred until approval

- Remove `noindex` and robots disallow only after the project owner approves public indexing and the legal/rights gates pass.
- Add final canonical base URL, verified social profiles and social preview image only after the concept domain and authorised assets are confirmed.
- Add `hreflang` for en-UG, lg-UG and sw-UG only after complete human-reviewed translations exist. Partial translations must not be described as complete.
- Add NewsArticle/Speech/Article schema only for approved PPU records with byline, source, date and rights metadata.
