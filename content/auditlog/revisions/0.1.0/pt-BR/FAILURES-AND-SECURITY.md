# Falhas e segurança

## Fail-open versus fail-closed

O middleware é não bloqueante e envia eventos para um canal em background. A aplicação deve definir quais operações falham abertas, quais exigem um caminho de auditoria confirmado e como operadores são notificados. O crate não toma essa decisão de política.

## Acesso

Restrinja a leitura da tabela a papéis operacionais e de segurança aprovados. Registros de auditoria podem revelar identidades, endereços IP, caminhos e ações de negócio.

## Retenção

Aprove retenção e exceções de exclusão antes do uso em produção. O design append-oriented não elimina obrigações jurídicas de excluir ou minimizar dados pessoais.

## Metadados sensíveis

Use uma allowlist de metadados. Nunca registre senhas, tokens de sessão, headers de autorização, segredos ou objetos sensíveis completos. Revise as representações de `audit_diff!` antes do deploy.

> [!SECURITY]
> O contexto de autenticação pertence à aplicação. Valide `user_id` e metadados da ação antes de enviar um evento explícito.
