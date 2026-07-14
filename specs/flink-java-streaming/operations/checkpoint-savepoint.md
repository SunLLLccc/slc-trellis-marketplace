# Checkpoint and savepoint

- Enable checkpointing for stateful production jobs and explicitly configure interval, timeout, tolerable failures, concurrency, storage, and retention.
- Align checkpoint mode with source/sink capabilities and document the actual end-to-end guarantee.
- Use savepoints for controlled upgrades and rescaling. Record trigger, verification, restore, and rollback commands per environment.
- Alert on duration growth, failure rate, alignment time, and state-size trends.
