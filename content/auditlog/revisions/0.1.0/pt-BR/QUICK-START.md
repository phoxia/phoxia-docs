# Início rápido

## Crie o pool

```rust configuração da aplicação
use phoxia_auditlog::{AuditConfig, AuditLayer};
use sqlx::PgPool;

let pool = PgPool::connect("postgres://...").await?;
let config = AuditConfig::new(pool, "my-service");
let (layer, audit) = AuditLayer::new(config);
```

## Adicione AuditLayer

Adicione `layer` ao router Axum com `.layer(layer)`. Mantenha o `AuditContext` retornado no estado da aplicação quando handlers precisarem de eventos explícitos.

## Registre um evento explícito

```rust evento explícito
use phoxia_auditlog::audit;

audit!(audit, "user.deleted", {
    "user_id": "abc-123",
});
```

## Verifique

Envie uma requisição, consulte `audit_log` e verifique ação, nome do serviço, timestamp e metadados esperados. Um evento enfileirado não comprova persistência; monitore falhas do writer e escolha a política de falha da aplicação.
