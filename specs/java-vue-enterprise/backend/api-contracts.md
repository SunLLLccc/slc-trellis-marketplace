# API contracts

- Controllers validate transport input and delegate one use case. Business rules stay outside controllers.
- Use explicit request/response DTOs and Bean Validation; never bind persistence entities directly.
- Keep error codes, pagination, timestamps, and identifiers stable and machine-readable.
- Update backend contracts, frontend types, UI states, fixtures, and tests together.
