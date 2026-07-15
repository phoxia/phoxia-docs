# Arquitetura

## Caminho da requisição

`AuditLayer` envolve o serviço Axum. Depois que uma resposta é produzida, ele captura método, caminho, status da resposta e latência, salvo quando o caminho é ignorado, e envia um `AuditEvent` por um canal no processo.

## Writer em background

`AuditLayer::new` inicia uma tarefa Tokio. O writer acumula eventos e insere um lote em uma transação PostgreSQL quando o buffer atinge o tamanho configurado, o intervalo termina ou o canal fecha.

## Limites de propriedade

O crate cuida da captura do evento e das tentativas de append. A aplicação do produto cuida da associação de identidade, classificação de eventos, disponibilidade do banco, autorização de acesso, retenção, exceções de exclusão, monitoramento e sua política fail-open ou fail-closed.

> [!WARNING]
> A entrega em background evita bloquear requisições, mas não garante que todo evento enfileirado chegue ao PostgreSQL.
