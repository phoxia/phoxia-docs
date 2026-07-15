# Referência da API

## Exports públicos

Phoxia Auditlog 0.1.0 exporta `AuditConfig`, `AuditContext`, `AuditEvent`, `AuditLayer`, `Auditable`, `audit!` e `audit_diff!`. Ele também reexporta `chrono` e `serde_json` para a expansão das macros.

## Compatibilidade

O crate exige Rust 2021 e integra com Axum 0.8, Tower 0.5, Tokio 1 e SQLx 0.8 com PostgreSQL. Trate a API 0.1.x como desenvolvimento inicial e revise as notas de release antes de atualizar.

## docs.rs

Use [docs.rs](https://docs.rs/phoxia-auditlog/0.1.0/phoxia_auditlog/) para assinaturas Rust geradas. Este guia continua autoritativo para limites operacionais e de produto que páginas de API geradas não cobrem.
