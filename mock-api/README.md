# FastAPI mock API

The mock API exposes the required read-only demonstration route contract under `/api/v1`. Every response includes `source`, `lastUpdated` and `isDemo: true`.

## Safety boundaries

- The data arrays are intentionally empty until an authorised source record is reviewed.
- No official people, Cabinet, bills, media, initiative outcome or statistical fixtures are fabricated.
- Contact and protocol POST routes always return HTTP 410 and confirm that data was not accepted, stored or transmitted.
- API documentation endpoints are disabled.
- CORS is restricted by `MOCK_API_ALLOWED_ORIGINS`; the default is local Vite development only.
- No production government service is connected.

## Routes

GET: `/api/v1/health`, `/site`, `/navigation`, `/posts`, `/posts/{slug}`, `/presidents`, `/past-presidents`, `/past-presidents/{slug}`, `/cabinet`, `/assented-bills`, `/assented-bills/{slug}`, `/initiatives`, `/initiatives/{slug}`, `/national-priorities`, `/media?type=photo|video`, `/search?q=`.

POST: `/contact`, `/protocol-request` (disabled; always returns 410).
