# Guided Documentation Design

**Status:** approved design

**Date:** 2026-07-15

**Scope:** `phoxia-docs` only. Phoxia DevKit implementation, `phoxia-changelog`, releases and RFC drafting are outside this change.

## Objective

Make the documentation easy to read, understand and navigate in sequence. Each guide must explain what an area is, when to use it, what happens, what it produces and where its exact reference lives.

## Current evidence

- `Reference` is the strongest Kit documentation group because its pages pair exact names with purpose and usage.
- `Skills` currently presents ten portable names as one code block before sending readers elsewhere.
- `Project lifecycle` is readable, but the broader workflow material does not first help the reader choose a workflow.
- Governance pages contain correct rules but lack a consistent visual entry point for applicability, ownership, approval and output.
- The header search is a small utility action aligned with language, theme and GitHub instead of the primary documentation control.
- Shared Documentation already names Getting Started, Public RFCs, Contributing and Support, but the last two are inert text.
- Recent Activity renders every release without a progressive disclosure action.
- Product availability badges do not center their text consistently.
- The interface already depends on `lucide-svelte`; the weak arrows, section marks, pencil and question mark are plain text symbols, not SvelteKit icons.
- The public RFC catalog is intentionally empty until independently authored public entries receive maintainer approval.

## Editorial model

Introductory pages use the same progression:

1. State the problem the area solves.
2. Explain when it applies and when it does not.
3. Present the smallest useful choice or sequence.
4. Name the resulting command, record or project change.
5. State authority, approval and safety boundaries.
6. Link to the exact Reference section.

Reference remains normative for exact commands, skill behavior, profiles and workflow steps. Introductory pages orient readers and do not duplicate entire contracts.

## Header and search

Desktop uses a three-column header: brand, centered search trigger and utilities. The search trigger is approximately 440 to 520 px wide and reads `Search in Phoxia Docs` or `Buscar na documentação Phoxia`, with a search icon and keyboard shortcut.

At narrow widths the existing dialog and keyboard behavior remain unchanged while the trigger reduces to an icon with an accessible name. The large home-page search is removed once the header control becomes primary, avoiding two competing search fields above the product directory.

## Ecosystem home

Product cards keep their existing content and availability states. `Available` and `Planned` become inline-flex badges with centered content, stable line height and consistent minimum height. Card metadata remains aligned even when descriptions wrap.

Shared Documentation becomes a two-by-two directory of equal cards:

- Getting Started;
- Public RFCs;
- Contributing;
- Support & Troubleshooting.

All four are real links. Contributing is based on the repository's public `CONTRIBUTING.md`. Support distinguishes normal documentation issues from private security reporting and does not invent an SLA.

Recent Activity shows the four newest real catalog releases. `Show all` or `Mostrar tudo` opens a localized activity index, styled consistently with the public RFC index, that lists the complete catalog history without a backend.

## Getting Started and icons

Getting Started keeps its two-product choice but adds relevant Lucide icons to the Kit, Auditlog and documentation-principle cards. Shared Documentation uses Lucide icons for onboarding, RFCs, contribution and support. Lux remains an expressive brand illustration and is not used as a generic utility icon.

Plain text symbols stop acting as interface icons. Decorative icons are hidden from assistive technology; actionable icon-only controls retain explicit accessible names.

## Quick Start return path

Quick Start adds a visible `Back to Kit docs` or `Voltar para a documentação do Kit` action before its eyebrow and title. When the referrer is a same-origin Docs page, the action returns to that exact URL. Direct visits and external referrers fall back to the selected version's Kit home.

The existing read-only command behavior, copy fallback, customization options and responsive layout do not change.

## Skills guidance

The Skills guide is reorganized into Core skills and Profile-specific skills. Every skill entry contains:

- installed `$name`;
- one-sentence purpose;
- a concrete `Use when` statement;
- the expected result or boundary;
- a deep link to its heading in Skills Reference.

The ten names remain unchanged. `phoxia-open` is identified as Phoxia-profile behavior and `phoxia-specialist` as specialist-profile behavior. The guide does not imply that those two skills belong to every profile.

Skills Reference remains the exact source for triggers, examples, profile membership and installation behavior.

## Workflow guidance

Workflow pages begin with a `Choose a workflow` matrix mapping user intent to the narrowest entry point and expected output. Project lifecycle keeps its existing Brainstorm, Decide, Bootstrap, Build, Synchronize, Release and Operate sequence.

Feature, fix, review, documentation, release, operations and handoff summaries link to their matching Workflow Reference headings. Introductory copy explains the human approval boundary before commands.

No visual workflow DSL or diagram renderer is added. Existing semantic headings, ordered lists, tables and callouts are sufficient.

## Governance guidance

Governance pages receive a consistent opening summary with:

- `Applies when`;
- `Produces`;
- `Owner or approver`;
- `Complete when`.

RFC, ADR and Feature Record governance starts with a decision table based on scope: cross-domain or governance decision, important local technical decision, or significant capability. Documentation governance links to the corresponding Skills and Workflow Reference sections. Legal readiness remains an engineering checklist and never claims legal compliance.

Historical decisions and released product behavior are not silently rewritten. Editorial clarification is distinguished from a normative product-contract change.

## Reference and safe internal links

Reference keeps its current structure and styling. Stable heading fragments allow orientation pages to link directly to exact entries. Relevant Reference sections may link back to their introductory guide.

The constrained Markdown renderer adds only root-relative paths and same-page fragments to its existing HTTPS link support. It continues to escape source text and rejects arbitrary schemes, protocol-relative URLs and raw HTML.

## Public RFC analysis

The following are approved candidates for later analysis and drafting, without number or normative status:

1. **Public surface ownership:** responsibilities and canonical sources across Phoxia Org, Docs, Changelog and product repositories.
2. **Product release metadata contract:** version manifests, immutable documentation, release records, publication order and compatible links across Kit, Auditlog, Docs and Changelog.
3. **Public decision publication boundary:** eligibility, review, translation, relationships, approved copies and integrity locks for public decisions.

The current UI and editorial improvements remain a Docs Feature Record evolution. DevKit initialization, Auditlog internals, the Changelog catalog and the Phoxia Org portal remain local Feature Records or ADRs unless a future decision expands their scope. A shared Auditlog or Pulse taxonomy is only a hypothesis and does not justify an RFC without adoption evidence.

## Accessibility and responsiveness

- Search, disclosure, back and card actions retain visible focus and at least 44 px touch targets where applicable.
- Header content fits the existing 320 px minimum viewport without horizontal page overflow.
- Badge text remains centered at desktop, tablet and mobile widths.
- Navigation order follows the visual reading order.
- Reduced motion and existing dialog focus restoration remain intact.
- English and Brazilian Portuguese routes receive equivalent structure and behavior.

## Verification

- Unit coverage validates safe relative and fragment links while rejecting unsafe schemes.
- Playwright covers centered desktop search, compact mobile search, real Shared Documentation links, the localized activity index, aligned badges and Quick Start return/fallback behavior.
- Article tests assert Skills, Workflow and Governance orientation plus their Reference links in both locales.
- Visual captures use the existing desktop, tablet and mobile contracts. Approved baselines are not replaced merely to make tests pass.
- Final verification uses `npm run verify` and `git diff --check`.

## Compatibility, release and ownership

Existing product, version, locale and article URLs remain valid. No dependency, backend, analytics, CMS or remote search service is added. The repository remains public AGPL-3.0-only; no specialist licensing change applies.

No tag, publish or deployment belongs to this work. If the compatible user-facing feature is released from the current pre-1.0 Docs package, release analysis would normally recommend a minor version, subject to human approval and the independent changelog workflow.
