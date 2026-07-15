# Failures and security

## Fail-open versus fail-closed

The middleware is non-blocking and sends events to a background channel. The application must define which operations fail open, which require a confirmed audit path, and how operators are notified. The crate does not make that policy decision.

## Access

Restrict table reads to approved operational and security roles. Audit records can reveal identities, IP addresses, paths and business actions.

## Retention

Approve retention and deletion exceptions before production use. Append-oriented design does not remove legal obligations to delete or minimize personal data.

## Sensitive metadata

Allowlist metadata. Never record passwords, session tokens, authorization headers, secrets or full sensitive objects. Review `audit_diff!` representations before deployment.

> [!SECURITY]
> Authentication context is application-owned. Validate `user_id` and action metadata before sending an explicit event.
