# State and serialization

- Key state using stable business identifiers and keep state small, bounded, and purpose-specific.
- Configure TTL only when expiration semantics are acceptable; test cleanup and late-record behavior.
- Use explicit serializers or schema evolution rules. Never make an incompatible state type change silently.
- Validate savepoint restore before deployment whenever state descriptors, UIDs, serializers, or max parallelism change.
