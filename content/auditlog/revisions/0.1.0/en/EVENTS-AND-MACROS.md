# Events and macros

## audit!

Use `audit!` with an `AuditContext`, an action name and optional JSON metadata. Prefer completed facts such as `user.deleted` over vague names.

```rust explicit fact
audit!(ctx, "session.revoked", {
    "session_id": session_id,
    "reason": "user_request",
});
```

## audit_diff!

`audit_diff!` records `before`, `after` and the set of changed field names for two values implementing `Auditable`.

## Auditable

Implement `to_audit_json()` with the smallest reviewable representation. Do not include passwords, tokens, secrets or unnecessary personal data. `changed_fields()` compares the two JSON objects.
