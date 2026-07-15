# Architecture

## Request path

`AuditLayer` wraps the Axum service. After a response is produced, it captures request method, path, response status and latency, unless the path is skipped, and sends an `AuditEvent` through an in-process channel.

## Background writer

`AuditLayer::new` spawns a Tokio task. The writer buffers events and inserts a batch in one PostgreSQL transaction when the buffer reaches its configured size, the interval elapses or the channel closes.

## Ownership boundaries

The crate owns event capture and append attempts. The product application owns identity association, event classification, database availability, access authorization, retention, deletion exceptions, monitoring and its fail-open or fail-closed policy.

> [!WARNING]
> Background delivery keeps requests non-blocking, but it does not guarantee that every queued event reaches PostgreSQL.
