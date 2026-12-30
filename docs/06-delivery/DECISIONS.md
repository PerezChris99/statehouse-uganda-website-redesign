# Decision record

This file records accepted project decisions. Revisit an entry when its assumptions change.

## DEC-001 — Independent concept, not an official service

**Status:** Accepted  
**Decision:** The project is an independent redesign proposal and must state that it is not the official State House website.  
**Reason:** Visitors must not confuse a concept with a government channel or authorised service.  
**Consequence:** Persistent distinction, authoritative outbound links and identity safeguards are required.

## DEC-002 — No unsupported facts or protected assets

**Status:** Accepted  
**Decision:** Do not publish unverified officeholders, appointments, statistics, laws, programme outcomes or media. Do not bundle protected identity or media without written rights and approval.  
**Reason:** Accuracy and rights clearance take priority over visual completeness.  
**Consequence:** Pending placeholders and a documented approval process are required.

## DEC-003 — No citizen-data capture in the concept

**Status:** Accepted  
**Decision:** Do not implement forms or workflows that collect citizen data, credentials, NINs or sensitive personal information.  
**Reason:** No approved operational purpose, data controller, retention policy or security model is defined.  
**Consequence:** Any future data-processing proposal requires a separate legal, privacy and security decision.

## DEC-004 — Documentation baseline precedes implementation

**Status:** Accepted  
**Decision:** Establish scope, logical architecture, guardrails and quality gates before adding application code.  
**Reason:** Implementation choices need to follow documented project boundaries.  
**Consequence:** The documentation baseline was completed before the initial frontend implementation.

## DEC-005 — Static frontend and no CI pipeline

**Status:** Accepted  
**Decision:** Use static HTML, shared CSS and vanilla JavaScript for the current read-only site. Do not add an API, database, authentication, personal-data forms or a CI pipeline. Run the source test suite and acceptance checks manually.  
**Reason:** The current product scope does not require a server-side runtime or visitor data processing, and the owner has explicitly rejected a CI pipeline.  
**Consequence:** Content is maintained in version control, hosting is selected separately, and all verification claims require recorded manual evidence. See [ADR-001](../02-architecture/ADR-001-STATIC-FRONTEND.md).
