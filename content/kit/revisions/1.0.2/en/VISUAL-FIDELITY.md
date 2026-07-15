# Visual fidelity

Use this workflow when a real design reference must become a verified interface. The result is evidence, not a subjective claim that two screens look close.

## Follow the evidence chain

| Stage | What happens | Output |
|---|---|---|
| Reference | Record the approved Figma, HTML or screenshot and its hash. | Immutable design evidence |
| Contract | Record viewport, fonts, tokens, dimensions, assets, interactions, states and accessibility. | `design/VISUAL-CONTRACT.md` |
| Implement | Build only the approved behavior using repository conventions. | Reviewable UI change |
| Compare | Render baseline and current at the same viewport and produce a pixel diff. | Baseline, current and diff |
| Approve | A human reviews differences before a baseline changes. | Approval evidence |

## Boundaries

Do not replace a baseline only to make CI pass. Do not call alternative mockups visual regression. For exact files, thresholds and responsive checks, continue to [Visual Fidelity reference](/kit/1.0.2/visual-fidelity-reference).
