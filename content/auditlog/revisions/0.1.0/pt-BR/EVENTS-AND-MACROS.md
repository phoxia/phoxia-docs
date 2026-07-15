# Eventos e macros

## audit!

Use `audit!` com um `AuditContext`, um nome de ação e metadados JSON opcionais. Prefira fatos concluídos como `user.deleted` a nomes vagos.

```rust fato explícito
audit!(ctx, "session.revoked", {
    "session_id": session_id,
    "reason": "user_request",
});
```

## audit_diff!

`audit_diff!` registra `before`, `after` e o conjunto de nomes de campos alterados para dois valores que implementam `Auditable`.

## Auditable

Implemente `to_audit_json()` com a menor representação revisável. Não inclua senhas, tokens, segredos ou dados pessoais desnecessários. `changed_fields()` compara os dois objetos JSON.
