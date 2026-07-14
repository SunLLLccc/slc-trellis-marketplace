# Configuration, schema, and observability

- Validate configuration at startup and keep credentials outside job artifacts.
- Version event schemas and define backward/forward compatibility and malformed-event handling.
- Emit throughput, lag, watermark, backpressure, checkpoint, restart, state-size, and sink-error metrics.
- Correlate records safely without logging entire payloads or sensitive fields.
