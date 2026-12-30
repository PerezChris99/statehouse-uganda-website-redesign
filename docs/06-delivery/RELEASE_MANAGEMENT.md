# Release management

## Branch model

- `perez`: development and integration branch.
- `main`: release branch.

Normal changes target `perez`. A release candidate is proposed from `perez` to `main` by pull request. Do not force-push either shared branch.

## Change flow

```mermaid
flowchart TD
    A[Issue or approved requirement] --> B[Scoped change]
    B --> C[Feature or fix branch]
    C --> D[Review and verification]
    D --> E[Merge to perez]
    E --> F[Release candidate review]
    F --> G{All release gates pass?}
    G -- No --> H[Return to perez and record blockers]
    H --> B
    G -- Yes --> I[Pull request to main]
    I --> J[Final review and merge]
    J --> K[Tag and publish release notes]
```

## Release gates

A release must not proceed until:
- application implementation and architecture are documented;
- all critical and high-severity issues are fixed or formally accepted by the responsible decision-maker;
- security and privacy review is complete for the actual data flows;
- content sources, translations and asset permissions are recorded;
- accessibility testing is complete with no unresolved release-blocking findings;
- automated checks and manual acceptance journeys pass;
- performance has been measured on representative production-like routes;
- deployment, monitoring, backup, rollback and incident ownership are documented;
- public-facing legal and institutional statements have been approved.

Documentation-only changes may be merged separately when they do not imply application completion. A release tag must identify a real, tested release.
