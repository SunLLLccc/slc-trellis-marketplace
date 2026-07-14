# API, state, and routing

- Centralize Axios transport and error normalization. API modules return typed feature-facing results.
- Keep server state close to its feature; use Pinia only for genuinely cross-route state.
- Route metadata expresses access requirements, while the server remains authoritative.
- Cancel or ignore stale requests and keep filters and pagination shareable through the URL.
