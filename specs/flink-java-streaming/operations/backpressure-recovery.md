# Backpressure and recovery

- Diagnose backpressure from source through sink; do not increase parallelism before locating the constrained operator.
- Define restart strategy, retry limits, failure-rate expectations, and external-system degradation behavior.
- Size buffers, asynchronous I/O concurrency, and sink batches using measured latency and throughput.
- Run failure drills for worker loss, connector outage, checkpoint failure, and restore from the last approved savepoint.
