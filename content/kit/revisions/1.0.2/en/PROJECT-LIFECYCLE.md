# Project lifecycle

Use the narrowest workflow that matches the current intent. Human approval remains between a proposal and any material change.

## Choose a workflow

| Intent | Start with | Expected result | Exact flow |
|---|---|---|---|
| Find the next project step | `$phoxia-devkit project guide` | Evidence-backed next action | [Project flow](/kit/1.0.2/workflow-reference#project-flow) |
| Deliver a capability | `$phoxia-devkit feature start` | Scoped feature, record, implementation and verification | [Feature and fix flow](/kit/1.0.2/workflow-reference#feature-and-fix-flow) |
| Correct a defect | `$phoxia-devkit fix start` | Reproduction, regression test and root-cause fix | [Feature and fix flow](/kit/1.0.2/workflow-reference#feature-and-fix-flow) |
| Assess risk or correctness | `$phoxia-devkit review change` | Evidence, confidence and unresolved decisions | [Review flow](/kit/1.0.2/workflow-reference#review-flow) |
| Update durable records | `$phoxia-devkit docs check` | Evidence-aligned docs and records | [Documentation flow](/kit/1.0.2/workflow-reference#documentation-flow) |
| Prepare a release | `$phoxia-devkit release analyze` | Version recommendation, compatibility and rollback plan | [Release flow](/kit/1.0.2/workflow-reference#release-flow) |
| Operate or transfer work | `$phoxia-devkit operate readiness` or `handoff` | Operational evidence or durable continuation state | [Operations and handoff](/kit/1.0.2/workflow-reference#operations-and-handoff) |

## Brainstorm

Clarify the problem, users, value, non-goals, platforms, data, identity, risk, cost, license and design. Produce a brief, alternatives and risks before scaffolding.

## Decide

Approve scope, stack, repository strategy, data model, security model and release policy.

## Bootstrap

Create only the accepted setup, CI, tests, documentation, community files and schema artifacts.

## Build

Significant capabilities use a Feature Record and evidence-backed implementation.

## Synchronize

Refresh managed project records only when relevant files or hashes changed.

## Release

Analyze impact, obtain human approval, prepare rollout and let approved automation publish.

## Operate

Maintain telemetry, runbooks, backups, support status and security policy.
