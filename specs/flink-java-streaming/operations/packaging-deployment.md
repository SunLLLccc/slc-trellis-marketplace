# Packaging and deployment

- Keep Flink-provided dependencies in Maven `provided` scope and build a reproducible application artifact.
- Inspect dependency convergence and shading/relocation; never package conflicting logging bindings or cluster libraries blindly.
- Externalize secrets and environment configuration. Validate required settings before creating the execution environment.
- A release records artifact checksum, Flink/Java version, configuration, savepoint, compatibility assessment, deployment steps, health checks, and rollback.
