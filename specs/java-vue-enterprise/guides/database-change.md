# Database change guide

Describe old and new schemas, compatibility window, backfill, indexes, deployment order, monitoring, and rollback. Prefer expand-migrate-contract for rolling deployments. Old and new application versions must never interpret the same column incompatibly.
