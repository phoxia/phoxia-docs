# Configuration

## Required fields

`AuditConfig::new(pool, service_name)` requires a SQLx `PgPool` and a service name. Use a stable service name when multiple applications write to the same table.

## Defaults

| Field | Default |
|---|---|
| `table_name` | `audit_log` |
| `skip_paths` | `/health`, `/metrics` |
| `batch_size` | `50` |
| `flush_interval_ms` | `100` |

Builder methods can replace the table name, add or replace skipped paths, and change batching thresholds.

## Skipped paths

Skipped paths use case-sensitive exact matching. Add internal health or metrics paths explicitly; do not assume prefixes or patterns are matched.
