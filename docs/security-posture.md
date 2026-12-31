# Security posture and release gates

## Scope

This project is a static React/Vite information prototype. It has no production authentication, payments, user accounts, citizen case handling, appointment submission or public data-write workflow. Contact and protocol mock fields are disabled. This reduces the exposed attack surface; it does not make the site immune to attacks.

## Hardening applied in source

- **Content Security Policy:** delivered through Netlify response headers. The policy restricts default resources to the same origin, blocks objects and all framing, restricts base URLs and form destinations, permits scripts/styles/fonts only from the same origin, limits images to the application and the two documented Wikimedia hosts, and limits connections/media/workers/manifests to the same origin.
- **No production localhost access:** `connect-src` no longer permits `http://localhost:8002`.
- **No inline-style exception:** `style-src 'unsafe-inline'` was removed. The display-preference bootstrap no longer writes an inline style property.
- **Anti-framing and MIME protections:** `frame-ancestors 'none'`, `X-Frame-Options: DENY`, and `X-Content-Type-Options: nosniff`.
- **Transport and browser policy:** Netlify configuration sets HSTS; response headers also set a strict referrer policy, a restrictive Permissions Policy, Cross-Origin-Opener-Policy, Cross-Origin-Resource-Policy, X-Permitted-Cross-Domain-Policies and DNS-prefetch policy.
- **Static asset caching:** fingerprinted assets receive immutable long-lived caching; the HTML entry point is not cached.
- **Dependency audit is not suppressed:** the Netlify npm flags no longer disable the audit step.
- **Reduced third-party surface:** the hosted Google Fonts dependency and associated preconnects were removed. A system font stack is used.
- **No inline React HTML injection:** repository code search did not identify a `dangerouslySetInnerHTML` usage at the time of this change.

## Verification still required

A source change is not proof of deployed security. Before release, confirm on the actual preview and production response:
1. Every security header is present on the homepage, generated routes and 404 responses.
2. The strict CSP does not block any legitimate asset, route hydration, slideshow, language selector, accessibility toolbar or preference persistence.
3. No remote image host outside the documented allowlist is required.
4. The dependency audit completes and every high/critical advisory is resolved or documented with an explicit mitigation.
5. Production dependencies, build artefacts, source maps and public assets contain no secrets, debug endpoints or development-only configuration.
6. Browser testing covers reflected/stored DOM injection paths, malicious URL handling, unsafe external links, route handling and local-storage parsing.
7. Lighthouse and browser network inspections confirm no unexpected third-party scripts or requests.

## Residual risks and limits

No website can honestly be guaranteed secure against every known or future attack. This work hardens the static frontend and reduces third-party allowances; it is not a penetration test or formal security certification.

The CSP and browser headers are defense in depth, not replacements for safe coding, dependency maintenance, hosting controls or incident response. If a backend, authentication, forms, uploads, search API or other write-capable service is added later, it requires a separate threat model and server-side controls including authorization, validation, rate limits, CSRF protection where applicable, secure session handling, audit logs, abuse monitoring and data-retention review.

The site must remain `noindex` and clearly labelled as an independent demonstration until content rights, legal review and owner approvals are complete.
