# Event time and watermarks

- Choose event time deliberately and define timestamp extraction, out-of-orderness, idleness, and late-data behavior.
- Document how each source partition advances watermarks and what happens when a partition stalls.
- Make window triggers, allowed lateness, side outputs, and deduplication semantics explicit.
- Test boundary timestamps and delayed/out-of-order records with deterministic clocks.
