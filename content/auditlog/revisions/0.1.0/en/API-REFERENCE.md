# API reference

## Public exports

Phoxia Auditlog 0.1.0 exports `AuditConfig`, `AuditContext`, `AuditEvent`, `AuditLayer`, `Auditable`, `audit!` and `audit_diff!`. It also re-exports `chrono` and `serde_json` for macro expansion.

## Compatibility

The crate requires Rust 2021 and integrates with Axum 0.8, Tower 0.5, Tokio 1 and SQLx 0.8 with PostgreSQL. Treat the 0.1.x API as initial development and review release notes before upgrading.

## docs.rs

Use [docs.rs](https://docs.rs/phoxia-auditlog/0.1.0/phoxia_auditlog/) for generated Rust signatures. This guide remains authoritative for operational and product boundaries that generated API pages do not cover.
