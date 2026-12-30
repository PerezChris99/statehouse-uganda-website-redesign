# Netlify hosting preparation

## Build settings

- Build command: `npm run build`
- Publish directory: `dist`
- Node: 22.16.0 (package requires Node 22.12+)
- Build runs `vite build` then `scripts/prerender.mjs`.
- Static routes and parameterised placeholder templates are written to `dist/**/index.html`.
- `dist/404.html` is generated for unknown routes.
- `public/_redirects` maps dynamic detail URL patterns to their pre-rendered placeholder documents.
- `public/_headers` contains security headers. The pre-render script adds hashes for the generated JSON-LD to the CSP allow-list.
- `netlify.toml` defines build/publish/cache/header settings.

## Connect a site for review

1. Connect this GitHub repository to Netlify.
2. Select `perez` as the deploy branch. Do not deploy from or merge to `main` for this review.
3. Confirm build command `npm run build`, publish directory `dist`, and Node `22.16.0`.
4. Keep deploy previews protected or unlisted until the concept, content, brand, legal and rights gates are reviewed.
5. Retain `noindex,nofollow` and robots disallow while approvals remain outstanding.

No Netlify site has been linked or deployed in this task.

## FastAPI mock API (separate host)

Netlify hosts the static frontend. The Python API is a separate service and is not deployed by the Netlify static build.

After the API host is selected:
- Set Netlify `VITE_MOCK_API_URL` to its HTTPS origin, without a trailing slash.
- Set API `MOCK_API_ALLOWED_ORIGINS` to the exact deployed Netlify origin and explicitly approved preview origins.
- Update `connect-src` in `public/_headers` (the CSP source of truth) to allow only that exact API origin plus local development if needed. The pre-render step adds CSP hashes for JSON-LD. `netlify.toml` contains the other response headers but intentionally does not define a duplicate CSP. Do not add a wildcard or a broad `https:` source.
- Keep CORS credentials disabled and allow only required methods/headers.
- For multi-worker API hosting, configure upstream edge rate limiting. The built-in API limiter is process-local.
- Confirm each API response includes `source`, `lastUpdated` and `isDemo: true`. Contact and protocol POST endpoints must remain disabled and return HTTP 410.

Without the API host, archive/detail views display the explicit mock API unavailable or no verified records state. No placeholder API host is configured.

## Security and metadata

- HTTPS and security headers are configured.
- JSON-LD uses WebSite/WebPage only, with hashes added to the CSP by the pre-renderer. It intentionally does not claim `GovernmentOrganization`.
- Google Fonts are currently requested from Google; see privacy and asset credits.
- No tracking or advertising scripts are included.
- Sitemap and canonical metadata are created at build time using Netlify's `URL`/deploy origin.
- Crawling remains disabled until the project owner approves indexing and all launch gates are met.

## Final deployment verification

After a Netlify deploy preview is available, verify:
- production build logs and publish output;
- direct load/refresh of every static route and dynamic placeholder pattern;
- 404 status for unknown paths;
- CSP hash validity and all response headers;
- API CORS and CSP origin matching;
- route-level metadata, canonical URLs and sitemap;
- absence of secrets in client bundles;
- rollback deployment availability.

A prepared `netlify.toml` is not proof of a successful Netlify build or deployment.
