# Operator and integration testing

- Unit-test pure transformations and use Flink operator/test harnesses for timers, state, watermarks, and side outputs.
- Use MiniCluster or an equivalent integration environment for checkpoint/restart and connector-boundary behavior.
- Test duplicates, out-of-order events, idle partitions, malformed data, recovery, and savepoint compatibility.
- Keep fixtures versioned and deterministic; never depend on production endpoints or credentials.
