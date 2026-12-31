# Issue register

This register separates completed repository and application work from unresolved content, rights, quality and operational dependencies. Closure requires evidence, not a statement that work is planned.

## Resolved

| ID | Finding | Resolution | Status |
|---|---|---|---|
| DOC-001 | Bootstrap README lacked purpose, status and scope | Replaced with project overview, architecture, source policy and repository map | Closed |
| DOC-002 | No documentation structure | Added a topic-based documentation library | Closed |
| DOC-003 | Repository governance files were absent | Added contribution, conduct, security, support and GitHub templates | Closed |
| DOC-004 | Licensing status was unstated | Added an explicit rights-reserved notice | Closed |
| DOC-005 | Institutional, factual, privacy and asset-use constraints were missing | Added safety, content and privacy guardrails | Closed |
| APP-001 | No application source was present | Added the initial static, multi-page frontend and shared assets | Closed for initial frontend |
| APP-002 | Frontend and runtime architecture were undecided | Accepted ADR-001: static HTML/CSS/JS, no API or database for current scope | Closed for current scope |

## Outstanding

| ID | Finding | Required evidence or action | Status |
|---|---|---|---|
| CONTENT-001 | Complete legacy URL inventory has not been supplied | Obtain the authoritative sitemap/export and build a tested redirect map | Open |
| CONTENT-002 | Full officeholder, Cabinet, history, bill, programme and legal records require review | Obtain current primary sources and content-owner approval before adding records | Open |
| RIGHTS-001 | No approved institutional identity/media asset package is recorded | Obtain written rights and asset attribution details before using protected assets | Open |
| LOCALE-001 | Full translations have not been supplied or reviewed | Obtain human-reviewed translations and language ownership before publishing them | Open |
| QA-001 | Accessibility and cross-browser acceptance is not complete | Perform keyboard, screen-reader, zoom, contrast and browser review; record evidence | Open |
| QA-002 | Security and privacy review of a real hosting configuration is outstanding | Select hosting, inspect logs/retention/settings and document the data flow | Open |
| QA-003 | Production performance has not been measured | Measure deployed representative routes and address verified issues | Open |\n| QA-004 | Responsive route matrix and real-device acceptance have not been executed | Run the expanded Playwright route/viewport matrix and manually verify representative iOS Safari and Android Chrome devices; attach results | Open |
| OPS-001 | Hosting, domain and deployment ownership are undecided | Choose the hosting provider and document access, deployment, rollback and incident ownership | Open |

## Delivery model

The repository intentionally has no CI pipeline. Source-level and manual acceptance checks are run by a maintainer and recorded in the relevant pull request. Do not report checks as passed unless they were actually run against the proposed revision.

## Closure policy

Close an item only when the required evidence is linked and the change is merged. Record the resolution, commit or pull request, verification method and remaining limitations.
