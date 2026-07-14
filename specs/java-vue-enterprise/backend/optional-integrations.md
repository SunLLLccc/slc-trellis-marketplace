# Optional integrations

Adopt only what the project uses:

- Dynamic data sources: document routing ownership, transaction limits, and fallback.
- Druid: justify pool sizing and expose safe metrics.
- Dubbo: version interfaces, set timeouts, and test compatibility and degradation.
- MongoDB: define document ownership, indexes, migration policy, and consistency.

Keep every integration behind an adapter so baseline domain code does not depend on its SDK.
