# Contributing

Contributions must preserve the project's independence, factual accuracy, accessibility and security requirements.

## Before making a change

1. Read the [project brief](docs/01-project/PROJECT_BRIEF.md), [scope](docs/01-project/SCOPE.md) and [safety guardrails](docs/04-governance/SAFETY_GUARDRAILS.md).
2. Check the [issue register](docs/05-quality/ISSUE_REGISTER.md) and existing discussions.
3. Open an issue before material architectural, content-model, privacy or design changes.
4. Do not introduce official marks, portraits, media, personal data or institutional claims without approval and provenance.

## Branch and pull-request policy

- Target `perez` for normal development changes.
- Target `main` only for an approved release integration from `perez`.
- Use descriptive branch names such as `docs/content-provenance`, `fix/navigation-keyboard` or `feat/media-index`.
- Keep changes focused and do not mix unrelated work.
- Never force-push a shared branch or commit secrets.
- Security, privacy, official-content, identity-asset and accessibility changes require maintainer review.

## Commit messages

Use:

```text
<type>(<area>): <imperative summary>
```

Common types: `feat`, `fix`, `docs`, `refactor`, `test`, `build`, `security`, `chore`.

Examples:
- `docs(content): define source verification policy`
- `fix(nav): restore keyboard focus after menu dismissal`
- `security(forms): reject unapproved personal-data fields`

## Documentation requirements

Every material behaviour change must record the reason, requirement, source and approval details, accessibility/security impact, actual verification results and known limitations. Update the issue register and decision record when relevant.

Do not report a test as passed unless it was run against the relevant revision.

## Pull-request acceptance

A pull request must explain the problem and approach, list affected routes or documents, identify risks, provide verification evidence and update relevant documentation. Use the [pull-request template](.github/PULL_REQUEST_TEMPLATE.md).
