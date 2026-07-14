# Topology and operator UIDs

- Separate job assembly, connectors, domain transformations, schemas, and configuration.
- Give every stateful operator a stable explicit UID. Treat UID changes as state migrations.
- Set parallelism and max parallelism intentionally and document rescaling constraints.
- Keep transformations focused and observable; avoid anonymous chains that obscure ownership and metrics.
