# Issue register

This register distinguishes documentation defects resolved by the repository-baseline change from product and governance work that remains open. It is not a substitute for tracked GitHub issues once implementation begins.

## Resolved in the documentation baseline

| ID | Finding | Resolution | Status |
|---|---|---|---|
| DOC-001 | Bootstrap README did not explain project purpose, status or boundaries | Replaced with project overview, scope, diagrams, repository map and status | Closed |
| DOC-002 | No navigable project documentation structure | Added documentation index and topic-based documents | Closed |
| DOC-003 | Contribution and GitHub community policies were absent | Added contribution, conduct, security, support and repository templates | Closed |
| DOC-004 | Licensing status was not stated | Added an explicit rights-reserved notice; no open-source grant is implied | Closed |
| DOC-005 | Institutional, factual, privacy and asset-use constraints were not recorded | Added safety guardrails, content governance and security/privacy requirements | Closed |

## Outstanding project gaps

| ID | Finding | Required evidence or action | Status |
|---|---|---|---|
| APP-001 | Application source is not present | Approve technical architecture and implement the application | Open |
| APP-002 | Framework, data strategy and deployment model are undecided | Record architecture decisions before implementation | Open |
| APP-003 | No automated test or CI pipeline is configured | Add checks with the first implementation and protect release gates | Open |
| CONTENT-001 | Complete legacy URL inventory has not been supplied | Obtain authoritative sitemap/export and build a tested redirect map | Open |
| CONTENT-002 | Officeholders, Cabinet, historical records, bills and programme data require verification | Obtain current primary sources and content-owner review | Open |
| RIGHTS-001 | No approved brand/media asset package is recorded | Obtain written rights and asset attribution details | Open |
| LOCALE-001 | Full page translations have not been supplied or reviewed | Obtain human-reviewed translations and language ownership | Open |
| QA-001 | No application accessibility, security or performance audit is possible yet | Complete audits after implementation exists | Open |

## Closure policy

Close an item only when the required evidence is linked and the change is merged. Update its status, resolution, commit or pull request and verification method. Do not close an issue because a document mentions the required work.
