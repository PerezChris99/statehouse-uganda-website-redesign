# Security and performance audit — 31 December 2026

## Executive result

This is a static React/Vite concept site deployed on Netlify. It does not currently provide public accounts, authentication, payments, citizen case handling, database writes, file uploads or working contact/protocol submissions. The optional FastAPI service in the repository is a fixture-only mock API and is not currently deployed with the public site.

The audit found and corrected two material issues in the source:
1. Production JavaScript source maps were publicly accessible. Vite now builds with `sourcemap: false`.
2. The declared i18next range allowed versions covered by a published prototype-pollution advisory. The app now pins i18next to the patched 26.3.4 release and pins its compatible react-i18next 16.6.6 integration.

The local Vite development and preview servers were also bound to all interfaces. They now bind to `127.0.0.1` only. A redundant homepage image preload was also corrected: HTML now preloads the same responsive Netlify Image CDN URL family used by the slideshow, rather than separately downloading the original Wikimedia URL.

These are risk reductions, not proof that the site is invulnerable. The source changes still require a successful preview and production deployment, followed by a fresh public scan.

## Scope and evidence

Reviewed the production GitHub source at the audit start, Netlify project/deployment configuration, Vite build config, package manifest, browser headers, routing, preference storage, API client, representative React templates and the optional FastAPI mock service.

Evidence collected:
- Public exposed-key/source-map scan of `statehouseug-concept.netlify.app`, 31 December 2026, 14:14:45 UTC; nine public files checked.
- Netlify edge request observations from approximately 14:10 to 14:14:45 UTC on 31 December 2026.
- Source configuration review of `vite.config.js`, `package.json`, `netlify.toml`, `public/_headers`, `index.html`, React route/rendering code, persisted preferences, API client and mock API.
- Published security advisories for i18next and Vite, linked in the dependency section.

This was a targeted source/configuration and hosting-observability audit. It was not a penetration test, external TLS test, full dependency installation/audit, Lighthouse run, browser automation run or real-device test.

## Findings and remediation

| Priority | Finding | Evidence and impact | Action / status |
|---|---|---|---|
| Medium | Public production source maps | The public scanner found `assets/index-B6KIZbhy.js.map` and `assets/vendor-BCg4_sum.js.map`. They disclosed original source paths/source content. No credential value was reported. | Fixed in source: Vite production source maps disabled. Verify the rebuilt production URLs return 404. |
| Medium | i18next dependency range included an affected release family | Previous manifest permitted i18next 25.x, which is within the advisory's affected range (through 26.3.3). The advisory requires attacker-controlled resource data to be passed to `addResourceBundle` with deep merge and overwrite enabled. The reviewed application uses local static translation resources; that exploit path was not found. | Fixed in source: pin `i18next@26.3.4` and `react-i18next@16.6.6`. A dependency install and full advisory scan are still required. [GHSA-6jcc-5g8w-32mx](https://github.com/advisories/GHSA-6jcc-5g8w-32mx). |
| Low | Local Vite servers listened on all interfaces | Both `server.host` and `preview.host` were `0.0.0.0`, making a developer's local server reachable from other network devices where network controls allow it. | Fixed in source: both now bind to `127.0.0.1`. The declared Vite 8.4.6 is newer than versions through 8.3.6 affected by [GHSA-p4f5-76q4-ffq7](https://github.com/advisories/GHSA-p4f5-76q4-ffq7); this host change is additional local hardening, not a claim that the repository had that CVE. |
| Low | Homepage hero preload did not match the actual image request | `index.html` preloaded the original Wikimedia URL, but `HeroCrossfade` requests the transformed `/.netlify/images` URL family. Since the URLs differ, this can cause an unnecessary second download on the first view. | Fixed in source: the HTML preload now uses the same CDN URL and responsive `imagesrcset`/`imagesizes` as the React slideshow. Confirm request reuse in a browser waterfall after deployment. |
| Medium | No dependency lockfile | The repository has no `package-lock.json` or alternative npm lockfile. A Netlify build can therefore resolve different compatible transitive dependency versions over time, reducing reproducibility and making a precise dependency audit harder. | Open. A lockfile should be generated with the project's supported Node/npm toolchain and committed, then deployment should use `npm ci`. It was not fabricated without a real package resolution/install. |
| Medium | No automated security/build gate and branches are unprotected | The inspected repository has no CI workflow; GitHub reported `main` and `perez` as unprotected with no required checks. A broken or vulnerable change can therefore be merged without a required automated gate. | Open governance control. The project's current no-CI workflow was not changed as part of this audit. Add a minimal automated dependency/test/build gate and protect `main` before treating releases as security-reviewed. |
| Low | Source and dependency review cannot guarantee future safety | Static source review cannot identify every browser, platform, dependency or future zero-day issue. | Ongoing: update dependencies, review new external origins/features, and repeat scans after releases. |

## Existing controls confirmed in source

- Content Security Policy in `public/_headers`: default to same-origin; scripts, styles, fonts and network connections are same-origin only; frames and objects are blocked; base URLs and form destinations are restricted; images are limited to same-origin, data URLs and the two documented Wikimedia hosts. No `unsafe-inline` exception is present in the configured script or style policy.
- Anti-framing: `frame-ancestors 'none'` and `X-Frame-Options: DENY`.
- MIME sniffing disabled with `X-Content-Type-Options: nosniff`.
- HSTS is configured in `netlify.toml`; referrer policy and restrictive permissions policy are also configured.
- COOP, CORP, X-Permitted-Cross-Domain-Policies and DNS-prefetch controls are present in `public/_headers`.
- Fingerprinted assets are configured for long-lived immutable caching; the HTML entry point is configured as no-cache.
- No analytics or advertising scripts are connected in the reviewed HTML/source. The homepage preloads a Wikimedia image; this is a third-party image request, not a third-party executable script.
- Contact and protocol form controls are disabled. The mock API submission routes return HTTP 410 and state they do not accept, store or transmit submitted data.
- React renders reviewed content as text nodes; no unsafe HTML rendering was identified in the inspected components. User search text is URL-encoded before API use. External links opened in new tabs use `rel="noopener noreferrer"`.
- Persisted browser preferences are held in local storage, with parsing guarded by try/catch and display values constrained. They contain interface preferences/saved routes, not authentication secrets or a server-side visitor record.
- The optional FastAPI mock service disables OpenAPI/docs endpoints, has an explicit CORS origin list with credentials disabled, uses a process-local request throttle and does not connect to a database. If it is ever separately deployed with multiple workers, its process-local throttle must be supplemented by an upstream shared/edge rate limit.

## Public exposure scan

The pre-remediation 14:14:45 UTC public scan checked nine public files and reported:
- Critical: 0
- High: 0
- Medium: 2 (the two source maps above)
- Confirmed exposed credential values: none reported.

At the same timestamp, the edge logs showed 404 responses for probes to `/.env`, `/.env.local`, `/.env.production`, `/.git/config`, `/config.js`, `/env.js` and `/env-config.js`. These are expected blocked/missing-file results from the scanner's exposure checks, not evidence that those files were present.

### Post-remediation production verification — 31 December 2026, 14:22 UTC

- PR #36 merged as commit `6b8237a5fc28828fcd0bf4471983e6363028e8e4`; Netlify production deploy `6b3664f2cf3bdda1d8085201` reached `ready`.
- Fresh public scan checked seven files on `statehouseug-concept.netlify.app`: **grade A**, zero critical, high, medium or informational findings. No exposed key or source-map finding was returned.
- The two previously exposed production source-map URLs both returned HTTP 404 after deployment.
- The live homepage and `/the-government/cabinet/` returned HTTP 200. The homepage, pre-rendered Cabinet route and a not-found route reported HSTS, CSP presence and `X-Frame-Options: DENY` in the HTTP checker.
- The production deploy published 54 generated pages and two changed assets; Netlify reported no functions and no edge functions in the deploy.
- The HTTP checker reports only selected headers. The presence of `X-Content-Type-Options`, `Referrer-Policy`, Permissions Policy and the exact CSP directives was not independently enumerated by that checker; those remain configured in source but require a full header capture for exhaustive verification.

The exposed-source-map remediation is therefore verified on the live production host. Dependency audit, automated tests, Lighthouse and real-device checks remain open.

## Performance and resource-use observations

### Netlify edge sample

Window: approximately 14:10–14:14:45 UTC, 31 December 2026. This is a short, low-volume sample and includes security scanning and deploy-preview requests.

- HTTP responses: 51 × 200, 22 × 304, 7 × 404 and 1 × 301.
- No function or edge-function invocations were recorded for the sampled popular URLs; the site is being served as static content. Image CDN transformations are the notable platform-side operation.
- The three observed JavaScript bundles transferred approximately 119 KB per complete set, estimated by dividing the aggregate byte counts by their observed request counts: main bundle ~59.8 KB, vendor bundle ~54.5 KB and runtime ~4.6 KB.
- The observed CSS asset transferred approximately 32.9 KB per request.
- These figures are edge response-byte observations, not a formal gzip/brotli bundle report or a complete browser waterfall. They are indicative only and must not be substituted for Lighthouse or the project's gzip budget check.
- Netlify Image CDN recorded 22 invocations, 388,094 aggregate response bytes and zero errors in the sample. Observed transformation latency was approximately 302 ms at p50 and 637 ms at p90.
- `304` responses indicate the browser/cache revalidated assets rather than receiving full content again. Fingerprinted assets are configured for immutable caching.

### Resource decisions

- Keep static pre-rendered pages as the default: it avoids per-page server execution and database work.
- Keep route-specific API requests conditional on the route; do not fetch content the current page does not need.
- Keep gallery images lazy-loaded and videos at `preload="none"`; retain high priority only for the initial hero image.
- Keep image CDN transformations and responsive widths; avoid loading original multi-megabyte images when a smaller suitable source exists.
- The initial hero HTML preload now targets the same CDN URL family as the React slideshow; browser waterfall verification is still required to confirm the browser reuses rather than duplicates the request.
- Do not add analytics, chat widgets, advertising pixels, video embeds or third-party JavaScript without a clear requirement and documented performance/privacy cost.
- Do not cache user-specific data. The optional mock API currently uses `no-store`; keep this privacy-preserving behaviour unless a safe public-fixture cache policy is deliberately introduced.
- Remove unused dependencies and assets only after import/reference checks; deleting by assumption can break routes or styling.

### Performance gate status

The sampled transfer sizes appear within the project's nominal JavaScript/CSS budgets, but those budgets are not marked passed. No Lighthouse report, Web Vitals field data, full browser waterfall, cold/warm cache comparison, mobile network throttle run or real-device test was available during this audit. LCP, CLS, INP and Lighthouse score therefore remain **not measured**.

## Attack-surface assessment

| Attack vector | Current exposure / assessment |
|---|---|
| Reflected or stored XSS | No public content-write workflow or enabled submission form. Reviewed React templates render content as text; CSP restricts script execution. Continue to validate all future dynamic content and external URLs. |
| DOM-based XSS | Search and route query values are encoded for URL/API use. No unsafe HTML sink was identified in inspected files. Full repository dynamic testing remains outstanding. |
| Clickjacking | Blocked by configured CSP `frame-ancestors 'none'` and `X-Frame-Options: DENY`. Confirm actual headers on every response type after deploy. |
| CSRF | No authenticated session or active state-changing browser endpoint in the public site. Reassess before adding any write endpoint or cookie-based identity. |
| SQL/NoSQL injection | No database or query layer is deployed. Not applicable to current static site; future backends require parameterised access and server-side validation. |
| SSRF | No current public endpoint fetches an arbitrary visitor-supplied URL. Keep remote image source allow-lists constrained. |
| Path traversal / local file disclosure | No user-controlled filesystem access or upload endpoint is present. Static route slugs do not map to server-side file operations. |
| Malicious uploads | No upload feature exists. |
| Authentication/authorisation bypass | No user accounts, roles, admin panel or protected records are exposed. Do not add a client-only access check if protected functionality is later introduced. |
| Open redirect | No general-purpose redirect parameter was identified in the inspected routing. Keep outbound destinations fixed/validated; do not redirect to arbitrary query-supplied hosts. |
| Dependency/supply-chain compromise | i18next advisory remediated in the manifest; missing lockfile and lack of CI remain open risks. Keep npm and hosting build credentials private and least-privileged. |
| Denial of service / resource exhaustion | Static delivery reduces app-server attack surface. Netlify edge protections are platform-managed; no independent volumetric DDoS test was performed. The optional mock API's limiter is per-process only. |
| Secret disclosure | Public scan found no critical/high exposed keys. Source maps were the medium finding and are disabled in source. Repeat after production deploy. |
| Hosting/repository compromise | No branch protection or required checks were present. Enable least-privilege access, MFA/passkeys on GitHub/Netlify, protected production branch and audited deploy permissions. These account controls were not changed here. |

## Required close-out checks

After the remediation PR is deployed:
1. **Done:** fresh production public scan — grade A, zero findings in seven checked files.
2. **Done:** both previously exposed `.map` URLs return 404 on production.
3. **Partially done:** homepage, Cabinet and 404 were checked for HSTS, CSP presence and anti-framing. Capture and inspect all configured response headers and browser CSP violations.
4. **Open:** run `npm audit` against the installed dependency tree; resolve high/critical advisories or record a justified exception.
5. **Open:** generate and commit the npm lockfile using the supported Node/npm version, then build with `npm ci`.
6. **Open:** run unit, E2E and lint commands; run Lighthouse on the home, Cabinet, media, contact and legal routes on a representative mobile profile.
7. **Open:** test on current iOS Safari and Android Chrome, including local storage disabled/corrupt, slow connection, failed images and reduced motion.
8. **Open:** protect `main` and ensure release changes require review and successful automated checks.

## Conclusion

The current public surface is materially simpler than a transactional government service: it is a static information concept with no live accounts, data intake, payments or citizen records. Existing browser security headers and static hosting reduce the attack surface. This audit fixed the known source-map exposure and updated the affected i18next dependency range in source.

Do not describe the site as immune, fully penetration-tested or certified secure. Future vulnerabilities, browser defects, dependency compromise, platform misconfiguration and account takeover remain possible. The security gate remains conditional on a ready production deployment, a clean fresh public scan, dependency installation/audit, automated tests and real browser verification.
