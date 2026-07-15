# Installation

## Requirements

Phoxia Auditlog 0.1.0 targets Rust Axum services with Tokio, Tower, SQLx and PostgreSQL. The application owns its database, authentication context and retention policy.

## Dependency

```toml Cargo.toml
[dependencies]
phoxia-auditlog = "0.1"
```

## Database table

Create the append-oriented table before starting the middleware:

```sql audit_log
CREATE TABLE IF NOT EXISTS audit_log (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID,
    action TEXT NOT NULL,
    ip TEXT,
    method TEXT,
    path TEXT,
    status SMALLINT,
    latency_ms INT,
    metadata JSONB,
    service_name TEXT NOT NULL,
    ts TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

The crate does not run this migration for the application.
