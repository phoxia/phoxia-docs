# Workflow reference

The DevKit workflow separates discovery, human decisions, implementation, verification and durable records. A workflow command does not broaden authority beyond the user's request.

## Project flow

1. `project guide` reads instructions and approved state, then identifies the smallest unfinished step.
2. `project init` starts a new repository plan; `project adopt` handles an existing repository.
3. Brainstorm clarifies problem, users, non-goals, platforms, data, identity, payments, risk, cost, license and design.
4. Human approval selects scope, stack, repository strategy, data model, security model and release policy.
5. Bootstrap creates only the approved setup, CI, tests, docs, community files and schema artifacts.
6. `project sync` refreshes managed records only when relevant hashes changed.
7. `project audit` checks architecture, contracts, data, security, privacy, legal, UI and operations.

## Feature and fix flow

`feature start` establishes scope, acceptance criteria, risks and a Feature Record for significant capability. `feature continue` resumes evidence-backed work. `feature review` verifies behavior, contracts, documentation and tests.

`fix start` first reproduces the problem and defines a regression test. `fix continue` tests hypotheses and fixes the root cause. `fix review` confirms the reproduction is gone and adjacent behavior remains intact.

```text Codex
$phoxia-devkit feature start auditlog documentation
$phoxia-devkit feature continue
$phoxia-devkit feature review
```

## Review flow

Choose the narrowest useful review. `review change` covers correctness and contract impact. Dedicated reviews cover security, reliability, privacy, legal, licensing, accessibility, performance and architecture. `review full` combines relevant risk surfaces but still reports evidence, confidence and unresolved decisions separately.

## Documentation flow

`docs check` discovers drift. Use `docs adr` for an important local technical decision, `docs feature` for a significant capability, and `docs rfc` for cross-domain or governance proposals. `docs data` maintains model artifacts, `docs operations` maintains runbooks, `docs changelog` records user-facing changes, and `docs sync` aligns records with repository evidence.

Accepted historical decisions are preserved. Changes are amendments or superseding records, never silent rewrites.

## Release flow

1. `release analyze` classifies public impact as no release, patch, minor, major or prerelease.
2. A human approves version and scope.
3. `release prepare` produces manifest, notes, migrations, compatibility and rollback information.
4. The repository's approved automation publishes.
5. `release verify` checks the published artifact, checksums, install path and documentation.

For pre-1.0, fixes normally increment patch and features or breaking changes increment minor. From 1.0, compatible fixes are patch, compatible features minor, and incompatible public contracts major.

## Operations and handoff

`operate readiness` checks telemetry, runbooks, backups, support and security. `operate incident` structures response evidence. `operate backup` and `operate restore` require explicit scope and human approval. `operate cost` reviews resource and vendor cost.

End an interrupted or transferred session with `handoff`. A handoff records the exact next action and commands, not hidden reasoning.
