# Release and upgrade checklist

- Confirm Flink 1.20 and Java 11 compatibility, dependency convergence, and provided scopes.
- Compare topology, UIDs, serializers, state descriptors, and max parallelism with the deployed job.
- Trigger and verify a savepoint; record artifact checksum, configuration, deployment, health checks, and rollback.
- Verify throughput, lag, watermarks, backpressure, checkpoints, restarts, and sink results after deployment.
