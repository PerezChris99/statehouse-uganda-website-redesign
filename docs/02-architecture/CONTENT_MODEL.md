# Content model

Every published factual record should carry enough metadata for a reviewer to establish where it came from and whether it is current.

## Common fields

| Field | Purpose |
|---|---|
| `id` | Stable internal identifier |
| `title` | Page or record title |
| `content_type` | News, speech, statement, publication, profile or other approved type |
| `body` | Approved content or concise summary |
| `source_url` | Direct authoritative source |
| `source_owner` | Institution or publisher responsible for the record |
| `published_at` | Original publication date, when supplied |
| `reviewed_at` | Date the concept's copy was last checked |
| `status` | Draft, pending verification, approved, withdrawn or archived |
| `rights_status` | Permission status for each non-original asset |
| `language` | Language of the actual content |
| `correction_note` | Public correction history where needed |

## Record states

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> PendingVerification
    PendingVerification --> Approved
    PendingVerification --> Rejected
    Approved --> NeedsReview
    NeedsReview --> Approved
    Approved --> Withdrawn
    Rejected --> Draft
    Withdrawn --> [*]
```

## Rules

- Missing provenance means the record is not ready to publish.
- Never use a review date as the original publication date.
- A summary must not change the meaning of its source.
- Do not recreate full articles unless the right to republish is clear.
- Do not infer an official title, date, author or institutional role.
- Store an explicit rights decision for every image, video, font and protected mark.
