# Persistência e batching

## Registros append-oriented

O schema fornecido e o writer inserem linhas de auditoria. O crate não as atualiza ou exclui e não adiciona chave estrangeira a partir de `user_id`, portanto excluir um usuário da aplicação não apaga o histórico automaticamente.

## 100 ms ou 50 eventos

Por padrão, o writer executa flush após 100 milissegundos ou quando 50 eventos estiverem no buffer, o que ocorrer primeiro. Fechar o canal também inicia uma tentativa final de flush. Cada lote usa uma transação PostgreSQL.

## Observabilidade

A versão 0.1.0 informa quando o canal de eventos fecha e registra falhas de inserção do lote. Aplicações devem coletar esses sinais, alertar sobre falhas e decidir se uma operação protegida pode continuar sem persistência de auditoria confirmada.

> [!DANGER]
> Não descreva escritas enfileiradas ou tentadas como persistência garantida.
