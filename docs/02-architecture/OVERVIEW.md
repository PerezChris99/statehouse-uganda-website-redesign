# Logical architecture

## Status

This document defines a logical target architecture. The repository does not yet contain an application implementation, framework selection, API or database. Those decisions require an architecture decision record before development.

## Logical components

```mermaid
flowchart TB
    B[Public visitor] --> WEB[Web presentation layer]
    WEB --> ROUTES[Navigation and page composition]
    ROUTES --> CONTENT[Approved content catalogue]
    CONTENT --> SOURCES[Source and rights metadata]
    SOURCES --> RECORD[Published content record]
    WEB --> ASSETS[Approved public assets]
    RECORD --> WEB
    WEB -. authorised outbound link .-> EXT[Official government source]
    WEB -. no unapproved transaction .-> STOP[No citizen-service processing]
```

## Separation of concerns

- **Presentation:** layout, navigation, interaction, responsive behaviour and accessibility.
- **Content:** typed records with owner, status, source, publication and review dates.
- **Governance:** editorial approval, legal review, source verification and rights checks.
- **Security:** input boundaries, dependency controls, deployment configuration and incident handling.
- **Operations:** monitoring, backups, retention, release management and rollback once a deployment model is selected.

## Architecture decisions still required

- Frontend framework and rendering model.
- Whether content is build-time, file-backed or managed by a CMS.
- API and persistence requirements, if any.
- Authentication and authorisation, if any.
- Hosting, CDN, DNS, TLS and environment strategy.
- Analytics and telemetry policy.
- Backup, recovery, retention and incident response.
- Integration boundaries and formal authorisation.

Do not add a database, authentication system or data-collection form without a documented requirement and threat model.
