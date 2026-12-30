# Netlify hosting preparation

## Static frontend

The repository is configured for Netlify:
- Build command: `npm run build`
- Publish directory: `dist`
- Node: 20.19.0
- SPA fallback: `public/_redirects`
- Security headers: `netlify.toml`
- Static routes are pre-rendered at build time into `dist/<route>/index.html` so their primary content is present in the HTML response before client JavaScript runs.
- `robots.txt` currently disallows crawling because this is an unapproved independent concept. Remove that restriction only after identity, legal, content and rights review.

## Required Netlify project settings

Connect the GitHub repository and select branch `perez`. Netlify should detect `netlify.toml`; confirm the build command and publish directory above. Do not deploy from `main` during this development review.

Set `VITE_MOCK_API_URL` to the HTTPS origin of the separately hosted FastAPI demonstration API, with no trailing slash, once that host exists. Set `MOCK_API_ALLOWED_ORIGINS` on the API host to the exact Netlify site origin and any explicitly approved deploy-preview origins. Do not use a wildcard CORS origin.

## API separation

Netlify hosts the React/Vite static frontend. The FastAPI mock API is a separate service and is not deployed by Netlify's static build. No API proxy or placeholder hostname has been configured. The frontend must not be treated as API-connected until the FastAPI service is hosted and the environment variable and CORS allow-list are configured.

## Before the first public release

1. Replace the deployment-preview origin with the final approved concept domain.
2. Verify every Netlify redirect and response header in the deployed site.
3. Test direct navigation and refresh on every static route.
4. Confirm no environment secret is present in `VITE_*` variables.
5. Keep the concept notice, noindex setting and crawl block until written approvals and content/asset rights are resolved.
6. Confirm a rollback deployment is available.

This is hosting configuration preparation, not a Netlify deployment or a claim that the site has been built successfully.
