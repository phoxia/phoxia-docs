# Global legal readiness

This is an engineering checklist, not legal advice.

| Applies when | Produces | Owner or approver | Complete when |
|---|---|---|---|
| A public product may process accounts, analytics, ads, payments, minors or personal data. | An engineering readiness assessment and unresolved legal questions. | Product owner with qualified legal review. | Markets, purposes, retention, rights, incidents and required notices are explicit. |

## Identify the boundary

Record controllers, processors, markets, personal data, purposes, retention, deletion, security, rights, incidents, subprocessors and international transfers.

## Protect minors and advertising choices

- Make children's best interests a design requirement and use high-privacy defaults.
- Minimize profile and location collection and define age assurance before restricted collection.
- Avoid behavioral ads to children and sensitive-category targeting.
- Label ads, separate them from recommendations and record consent and purpose.

## Protect authentication

Bind passkeys, OTP, authenticator apps, device approval and number matching to context. Expire challenges, prevent replay and do not store biometric templates.

Draft and review Terms and Privacy before a public frontend collects accounts, analytics, ads, payments or personal data.

Continue to [Skills reference](/kit/1.0.2/skills-reference) for the responsible workflow package and [Workflow reference](/kit/1.0.2/workflow-reference) for the exact sequence.
