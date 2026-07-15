# RFC, ADR and Feature Record governance

| Applies when | Produces | Owner or approver | Complete when |
|---|---|---|---|
| A durable decision or significant capability must be recorded. | An RFC, ADR or Feature Record selected by scope. | The authority named by the affected repositories. | Identity, status, translations, locks and implementation evidence agree. |

## Choose the record

| Scope | Record |
|---|---|
| Cross-domain, platform, ownership, security, privacy or governance decision | RFC analysis |
| Important local technical decision | ADR |
| Significant capability with flows, failures, tests and rollout | Feature Record |

## Preserve identity and history

Draft RFCs have a slug and no number. An accepted RFC receives the next number and immutable identity. Infrastructure is classified by scope, not as a fourth record type.

English is canonical. Portuguese is an approved translation. Review both once, copy exact accepted files and store SHA-256 locks. Use an amendment for compatible clarification and a superseding RFC for a material normative change.

Continue to [Skills reference](/kit/1.0.2/skills-reference) for the responsible workflow package and [Workflow reference](/kit/1.0.2/workflow-reference) for the exact sequence.
