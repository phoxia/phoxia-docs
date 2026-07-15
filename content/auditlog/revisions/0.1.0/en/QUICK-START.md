# Quick Start

## Create the pool

```rust application setup
use phoxia_auditlog::{AuditConfig, AuditLayer};
use sqlx::PgPool;

let pool = PgPool::connect("postgres://...").await?;
let config = AuditConfig::new(pool, "my-service");
let (layer, audit) = AuditLayer::new(config);
```

## Add AuditLayer

Add `layer` to the Axum router with `.layer(layer)`. Keep the returned `AuditContext` in application state when handlers need explicit events.

## Record an explicit event

```rust explicit event
use phoxia_auditlog::audit;

audit!(audit, "user.deleted", {
    "user_id": "abc-123",
});
```

## Verify

Send a request, query `audit_log` and verify the action, service name, timestamp and expected metadata. A queued event is not proof of persistence; monitor writer failures and choose the application's failure policy.
