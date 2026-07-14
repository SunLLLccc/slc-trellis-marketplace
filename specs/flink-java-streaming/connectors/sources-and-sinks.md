# Sources and sinks

- Keep connector SDK types at adapter boundaries and map to versioned internal events.
- Define offset/startup behavior, partition discovery, schema compatibility, and credential injection for every source.
- Define end-to-end delivery semantics. Sinks must be idempotent or transactional when exactly-once outcomes are claimed.
- Set timeouts, retries, batching, rate limits, and dead-letter behavior explicitly; expose connector lag and failures.
