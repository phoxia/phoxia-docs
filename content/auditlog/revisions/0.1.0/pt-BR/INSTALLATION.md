# Instalação

## Requisitos

Phoxia Auditlog 0.1.0 atende serviços Rust com Axum, Tokio, Tower, SQLx e PostgreSQL. A aplicação é proprietária do banco, do contexto de autenticação e da política de retenção.

## Dependência

```toml Cargo.toml
[dependencies]
phoxia-auditlog = "0.1"
```

## Tabela no banco

Crie a tabela append-oriented antes de iniciar o middleware:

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

O crate não executa essa migração pela aplicação.
