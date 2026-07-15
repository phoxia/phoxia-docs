# Visual Fidelity reference

Visual Fidelity turns an approved Figma frame, standalone HTML file or screenshot into a testable implementation contract. It does not mean choosing whichever implementation looks acceptable afterward.

## Evidence set

Store approved evidence in predictable project paths:

```text Files
design/reference.html
design/VISUAL-CONTRACT.md
design/screenshots/
design/assets/
design/tokens.json
```

Record the source path or URL, file hash, approval date, owner and scope. A hash proves which exact local reference was used. It does not prove the design was approved; approval is a separate human decision.

## Visual contract

The contract records:

| Area | Required evidence |
| --- | --- |
| Viewports | Exact width, height, pixel ratio and browser for desktop, tablet and mobile. |
| Typography | Font files, family, weight, size, line height, letter spacing and fallback. |
| Layout | Container widths, grid, gaps, padding, alignment, sticky regions and overflow. |
| Color | Background, surface, text, borders, accents, semantic states and dark theme. |
| Assets | Source, dimensions, crop, aspect ratio, alt text and licensing. |
| Interaction | Hover, focus, pressed, expanded, loading, empty, error and success states. |
| Responsive behavior | Breakpoints, reflow, hidden content, drawers, touch targets and safe areas. |
| Accessibility | Heading order, landmarks, names, contrast, keyboard order, focus restoration and reduced motion. |

Token names belong in `design/tokens.json`; implementation-specific selectors do not. When a value is inferred rather than measured, label it as an inference with confidence.

## Contract workflow

Use the UI skill to create the contract before implementation:

```text Codex
$phoxia-ui contract design/reference.html
```

```text Claude Code
/phoxia-core:ui contract design/reference.html
```

Then implement the approved contract and keep each deviation explicit. Do not replace an existing design simply because a library default is easier.

## Screenshot verification

Render baseline and current at the same viewport, browser, theme, data, font state and animation state. Produce three artifacts: approved baseline, current render and pixel diff.

```text Codex
$phoxia-ui visual-test design/VISUAL-CONTRACT.md
```

A screenshot test must have a deterministic wait condition, stable data, local assets and a documented tolerance. Disable motion for capture unless motion itself is the contract under test.

> [!WARNING] Updating the baseline solely to make CI pass discards the approval signal. A changed baseline requires review of the visible difference and renewed approval.

## Accessibility verification

Pixel similarity cannot verify semantics. Run keyboard, focus, accessible-name, landmark, heading and contrast checks separately. Mobile controls need at least a 44 by 44 CSS pixel target. Drawers restore focus to their opener and close with Escape.

```text Codex
$phoxia-ui accessibility
```

## Reference HTML and external assets

Treat standalone HTML as evidence, not executable production code. Audit scripts, remote fonts, tracking, placeholder commands and inaccessible controls before translating the reference into project-native components. Copy only approved assets with provenance; prefer static local assets for deterministic builds.

## Shared design systems

When several Phoxia frontends repeat tokens and components, create a separately versioned `phoxia-ui` design system with tokens, components, accessibility contracts, documentation, migration notes and visual baselines. Do not extract a shared package from a single speculative use case.
