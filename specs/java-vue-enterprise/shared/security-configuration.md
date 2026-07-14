# Security and configuration

- Keep secrets outside source control and fail startup when required settings are absent.
- Enforce authorization on the server. UI checks improve experience but are not a security boundary.
- Validate typed environment-specific configuration and document safe defaults.
- Review CORS, CSRF, token/session storage, dependency provenance, and log redaction before release.
