# Configuração

## Campos obrigatórios

`AuditConfig::new(pool, service_name)` exige um `PgPool` do SQLx e um nome de serviço. Use um nome estável quando várias aplicações gravarem na mesma tabela.

## Padrões

| Campo | Padrão |
|---|---|
| `table_name` | `audit_log` |
| `skip_paths` | `/health`, `/metrics` |
| `batch_size` | `50` |
| `flush_interval_ms` | `100` |

Métodos builder podem substituir o nome da tabela, adicionar ou substituir caminhos ignorados e alterar os limites de batching.

## Caminhos ignorados

Caminhos ignorados usam correspondência exata e diferenciam maiúsculas de minúsculas. Adicione caminhos internos de health ou métricas explicitamente; não presuma correspondência por prefixos ou padrões.
