# Documentation standard

| Applies when | Produces | Owner or approver | Complete when |
|---|---|---|---|
| A project needs durable system, data, operations, UX, legal or decision documentation. | The minimum files plus evidence-backed domain records. | Repository maintainer and named domain owners. | Links, models, examples and deployed behavior agree. |

## Minimum project documentation

```text
CLAUDE.md
AGENTS.md
.phoxia/project.yaml
CHANGELOG.md
docs/
  SYSTEM.md
  DATA.md
  OPERATIONS.md
  UX.md
  LEGAL.md
  records/
```

## What each record owns

`DATA.md` maintains models, ownership, fields, relations, indexes, constraints, classification, retention and schema drift. Migrations are normative history, ORM metadata is declared implementation and the deployed database is observed reality.

`OPERATIONS.md` maintains SLOs, telemetry, health, alerts, backup, degraded modes and rollback. `LEGAL.md` tracks markets, personal data, minors, ads, consent, Terms and Privacy readiness.

Continue to [Skills reference](/kit/1.0.2/skills-reference) for the responsible workflow package and [Workflow reference](/kit/1.0.2/workflow-reference) for the exact sequence.
