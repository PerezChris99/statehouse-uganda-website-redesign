# Security policy

## Project status

This repository is currently a documentation baseline. It has no application release or production service to report as supported. The requirements below define the minimum expected controls for future implementation.

## Reporting a vulnerability

Do not disclose a suspected vulnerability in a public issue, pull request or discussion.

Use GitHub's private vulnerability reporting feature from the repository's **Security** tab when available. If private reporting is not enabled, contact the repository owner through their verified GitHub profile and request a private channel. Do not include credentials, citizen records or unrelated personal information.

Include the affected component or revision, reproducible steps, impact, safe proof-of-concept details and a suggested mitigation where known. Do not access, modify or retain data belonging to other people while validating a finding.

## Security expectations

- Keep secrets, tokens, private keys and production configuration out of Git.
- Validate all untrusted input at the server boundary.
- Apply context-aware output encoding and safe query parameterisation.
- Use least privilege and server-side authorisation if protected features are introduced.
- Apply CSRF protections where relevant, rate limits and request-size limits.
- Use secure transport and security headers in deployment.
- Review dependencies and remove unused packages.
- Never log passwords, access tokens, NINs or unnecessary personal data.
- Review uploads, redirects and embedded content as untrusted input.
- Threat-model changes involving identity, forms, data storage or external integrations.

Use the stable [OWASP Application Security Verification Standard 5.0.0](https://asvs.owasp.org/) as a verification reference where applicable. Select verification depth based on the eventual system's risk and data classification.

## Release rule

No release may be described as security-approved until the implemented system has been threat-modelled, tested, reviewed and its findings dispositioned. See [Security and privacy](docs/04-governance/SECURITY_AND_PRIVACY.md) and [Release management](docs/06-delivery/RELEASE_MANAGEMENT.md).
