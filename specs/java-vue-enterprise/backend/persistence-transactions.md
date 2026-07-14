# Persistence and transactions

- Repositories express domain-oriented queries; isolate ORM or SQL details in infrastructure.
- Put transactions on application services and keep remote calls outside long database transactions.
- Schema changes need compatibility, backfill, index, deployment-order, monitoring, and rollback notes.
- Prevent N+1 access deliberately and test query behavior for list endpoints.
