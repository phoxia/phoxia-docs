# Phoxia Docs Visual Evolution Design

Status: approved by the maintainer on 2026-07-15

## Objective

Evolve `phoxia-docs` into the complete public documentation experience shown by the new local design references while preserving the versioned, localized and accessible documentation system already implemented.

This is an evolution of the existing product, not a replacement. The work covers the global Docs home, product documentation, articles, Quick Start, public RFCs, shared search, real system states and responsive behavior.

## Scope

In scope:

- `docs.phoxia.org` global home
- product documentation homes
- product and version navigation
- documentation articles and specialized documentation templates
- Phoxia Kit Quick Start inside Docs
- public RFC index and public RFC articles
- local public search across Docs and public RFCs
- shared content components, provenance, relationships and feedback
- responsive and accessibility behavior
- truthful system states that have a real path in the static application

Out of scope:

- `kit.phoxia.org` and `../phoxia-kits/devkit/site`
- `changelog.phoxia.org` and `../phoxia-changelog`
- redesigning the Phoxia Kit landing page
- rebuilding the Changelog application
- importing, copying, sanitizing or publishing material from the private `../rfcs` vault
- federated cross-site search until a public versioned contract exists
- a new CMS, server-side search service, analytics service or syntax-highlighting dependency

Cross-site references may link to the existing Kit and Changelog applications, but this project does not own their interfaces or implementation.

## Evidence and constraints

### Current implementation

The repository already provides:

- immutable product documentation versions and `latest` aliases
- canonical English routes and `/pt-BR` localized routes
- product documentation homes
- a desktop documentation sidebar with a product-specific version selector
- a three-column article layout with a sticky table of contents
- accessible mobile navigation with Escape and focus restoration
- constrained Markdown rendering and clipboard fallback
- a truthful read-only ten-step Quick Start based on the local CLI option contract
- global and product documentation catalogs
- light and dark themes

The current `/rfcs` route is a public-safe placeholder. Global search is displayed as unavailable rather than implemented.

### Public RFC boundary

The adjacent `../rfcs` repository identifies itself as a local-only proprietary vault. Its README states that public repositories do not receive private RFCs or redacted variants and instead use independently authored public RFCs, ADRs and Feature Records.

Therefore:

- `phoxia-docs` owns an independent public RFC catalog and public RFC source files.
- Entries require explicit public approval before they are added.
- Private titles, numbers, excerpts, tags, relationships and translation metadata are never read or transformed by the Docs build.
- Gaps in public RFC numbering are not explained.
- Search indexes only files already committed to the public Docs repository.

### Approved local references

The source folder `Phoxia DevKit landing page/` is design evidence and is not shipped as application code.

| Surface | Reference | SHA-256 |
| --- | --- | --- |
| Global Docs home | `GlobalDocsHome.dc.html` | `0901a368f434a7aa9f83f6822c9a70621b91b0225b2b6e366ba299767b8d67f1` |
| Product Docs home | `KitDocsHome.dc.html` | `108cc51514e9ec0d7b1aee80cd9110f756c9556561220a1b76073f52f3ccb2f5` |
| Documentation destinations | `KitDocPages.dc.html` | `cc81848be37c9ecaac76a1f931dd0a8f738a2350ea0a38daf3c59e9dfbfd1df2` |
| Standard article | `DocArticle.dc.html` | `fd080d59fb556aa4c63944cd2f2acfad2a89131c925607c92340e001be9d3474` |
| Specialized article | `KitArticle.dc.html` | `a16a8789a275bb98f727cedae53538b1a795d198aeace771c48aeb7a84e8bf5b` |
| Quick Start | `QuickStart.dc.html` | `530a43b747f98789fff8c118b8d48f74a228c9fc8133624e0fbad521c896feb3` |
| Public RFCs | `RfcView.dc.html` | `cb8143c79dc59c9175506053f568792c6741db483c5e2bfbabd266a334525a2d` |
| Shared search | `SharedInfra.dc.html` | `e5076e6da3c1f37da52ad5b5b01fd332c77e3429d6415623d6211b3acfb74824` |
| System states | `SystemStates.dc.html` | `a288cc23b9d7ecf520a215ccfbc4ace9b245110dd5d824aee8f3ae42c818f219` |

Reference mock data is illustrative. Product names, versions, dates, commands, compatibility claims and RFC metadata must come from public repository evidence.

## Design direction

Use progressive visual evolution. Keep the existing routes, catalogs and accessible interaction model, then introduce the stronger hierarchy and components from the new references through the shared Docs shell.

Rejected alternatives:

1. Replacing every current screen with the standalone mockups would discard working version, locale and accessibility contracts and risk publishing fictional content.
2. Implementing only RFCs and search would leave the article system and product navigation visually inconsistent.

## Visual foundation

Preserve:

- warm light background and near-black dark background
- amber primary accent and violet secondary accent
- semantic group colors
- Geist, Inter and JetBrains Mono
- restrained borders, rounded surfaces and compact metadata
- small contextual Lux expressions
- `Phoxia • Page` titles
- reduced-motion behavior

The packaged local fonts remain authoritative. The remote Google Fonts import in `src/app.css` must be removed in favor of local font packages already used by the other Phoxia public applications.

## Shared Docs shell

### Global header

The global header remains Docs-specific:

- Phoxia Docs brand and home link
- visible search trigger on desktop
- compact search action on mobile
- language, theme and GitHub controls

The header does not contain product or version selectors. It does not adopt the product marketing navigation from `kit.phoxia.org`.

### Product sidebar

Product context belongs at the top of the documentation sidebar in this exact order:

1. product selector
2. version selector
3. documentation groups

The selectors are stacked vertically, not placed side by side. A 258 px sidebar does not provide durable room for product names, version status and accessible targets in a horizontal pair.

The product selector shows the active product name and a restrained semantic marker. Its menu lists only products with published documentation.

The version selector preserves the current behavior:

- newest version first
- only the current newest stable version receives `latest`
- stable, preview, supported, unsupported and archived states are textual as well as colored
- changing version preserves the current article when that article exists in the target version
- otherwise it opens the target product version home

Changing product opens that product's stable documentation home. The application must not guess an equivalent article across different products.

### Mobile navigation

Below 720 px, the sidebar becomes the existing accessible modal drawer. Product and version selectors remain stacked at its top, followed by search and navigation groups. Escape closes the drawer and focus returns to its opener.

## Global Docs home

Retain the current page structure and refine it with the hierarchy from `GlobalDocsHome.dc.html`:

- centered ecosystem hero
- working global search trigger
- directory containing only products present in the public product catalog
- real status, latest version, interface kind and meaningful update metadata
- shared documentation links
- compact recent public activity from local product and public RFC catalogs

The page must remain intentional with two documented products. Planned product cards are shown only when a public project decision explicitly enables them. Mock products and dates are not copied from the reference.

## Product Docs home

Preserve the current title, lead and beginner path. Refine the page to provide:

- clearer product breadcrumb
- stronger beginner-path hierarchy
- grouped section summaries instead of a flat card for every article
- task-oriented shortcuts
- recent or updated documentation derived from catalog metadata
- preview, archived and translation-fallback banners when applicable
- a restrained external link to the product site

The beginner path contains only existing published documents. Its length is data-driven rather than fixed to the seven illustrative reference steps.

## Information architecture

The target product navigation supports these groups when published content exists:

1. Get started
2. Installation decisions
3. Core concepts
4. Configuration
5. Operate
6. Troubleshooting
7. Reference
8. Community

The catalog does not render empty groups or placeholder links. Existing groups remain until their documents are deliberately migrated into the target information architecture.

## Documentation articles

Keep the desktop grid of product sidebar, bounded article column and table of contents. Extend the article header and footer with:

- product and section breadcrumb
- title and concise summary
- supported product version
- last meaningful update
- estimated reading time
- canonical language and translation status
- compact provenance
- public source and edit links when available
- previous and next navigation
- related documentation, public RFCs and releases
- page feedback actions

The table of contents remains sticky on wide screens and becomes a native collapsible section at smaller widths.

### Provenance

The primary provenance row shows only version, meaningful update and reading time. An expandable details section may show canonical language, translation freshness, source repository, source file, last verified product version, generation state and related public records.

Supported states:

- verified and current
- newer product version available
- article may be stale
- Portuguese translation behind English
- source unavailable
- archived content
- moved page

## Content components

Extend the constrained Markdown renderer with a small variant system rather than a separate Svelte component for every block.

Supported visual variants:

- note
- tip
- warning
- danger
- security
- compatibility
- migration
- deprecated
- terminal
- code
- expected output
- file tree
- before and after diff
- generated file
- definition grid
- version availability
- related document
- related public RFC
- related release

Every semantic block has an icon or label in addition to color.

### Terminal and code blocks

The terminal is the first visual component to upgrade:

- separate header with `terminal`, `code`, `output` or a filename label
- copy action fixed outside the horizontally scrollable source area
- selectable text
- optional prompt separated from the command
- neutral, success, warning and error output styles
- screen-reader label describing terminal output
- live-region copy feedback
- existing manual-selection fallback when clipboard access fails

No syntax-highlighting dependency is added. Existing safe inline rendering and semantic color classes cover the approved visual need.

## Specialized documentation templates

The screens represented in `KitDocPages.dc.html` are variants of the shared article system, not separate applications:

- section index
- installation reference
- upgrade
- migration
- uninstall
- troubleshooting hub
- troubleshooting article
- error index
- error detail
- public architecture overview
- contributing

Each template reuses the shell, sidebar, provenance, relationships, feedback and responsive rules. A route is published only with reviewed source content and confirmed product facts.

## Quick Start

Preserve the current read-only ten-step option model and real command builder. Refine the experience with:

- Recommended and Customize presentation modes over the same supported options
- stronger step-card hierarchy
- compact sticky desktop summary
- collapsible mobile summary
- full impact review using Create, Update, Preserve, Remove and Backup labels
- shared terminal component for the generated command and expected output
- textual and visual warnings for Replace, no backup, invalid combinations and outdated CLI data when those states are supported by the local option contract
- contextual Lux expressions that never act as technical evidence

Recommended mode applies existing safe defaults. Customize exposes only options already represented by the local command contract. The browser never claims to inspect or modify the user's machine.

## Public RFC experience

### Public source model

Public RFC source files and metadata live inside `phoxia-docs`. A public RFC catalog entry contains:

- public number and slug
- public title and abstract
- public decision status
- affected public products
- approved public authors when present
- creation, meaningful update and decision dates when public
- implementation state
- available public translations
- explicitly public supersession and relationship links
- source paths for each public locale

The catalog validator rejects missing sources, duplicate public numbers and relationships to unknown public entries. It does not read `../rfcs`.

### RFC index

Replace the placeholder with:

- Docs identity and global shell
- `Phoxia • RFCs` title
- public RFC search trigger
- status, product and topic filters
- update-date sorting
- dense readable list
- number, public title, status, abstract, product and meaningful update per entry
- contribution guidance
- empty and no-result states

Counts are computed only from the public catalog.

### RFC article

The RFC article uses the shared article typography with stronger public metadata, decision timeline, public revision history and implementation state. It supports abstract, motivation, goals, non-goals, terminology, proposal, security and privacy, compatibility, migration, alternatives, rollout, public operational impact, unresolved public questions, decision and public implementation tracking.

A curated public edition shows this restrained notice:

> Public edition. This document describes the public architectural contract. Internal implementation and operational details are intentionally omitted.

Relationships are rendered only when both endpoints are present in the public catalog.

## Shared search

Implement a static command-palette search over build-time public data:

- product documentation documents and headings
- public RFC content and public metadata

Scopes:

- all public Docs content
- current product
- public RFCs
- CLI reference
- API reference

Each result shows title, product, content type, version, language, breadcrumb, matched excerpt, meaningful update and canonical or translated state.

The palette supports visible triggers, a keyboard shortcut, arrow-key navigation, Enter, Escape, initial suggestions, loading, no results, version mismatch and unavailable translation. On mobile it occupies the viewport and restores focus to its opener when closed.

The first release does not index Changelog content. It links to the existing Changelog application. Federated search requires a separately approved public contract.

Search is local, stores no query history and sends no telemetry.

## Feedback and relationships

Article, RFC and supported detail pages expose:

- helpful or not helpful
- report issue
- suggest edit
- report outdated command when relevant
- report translation issue
- copy permanent link
- view public source

Until a feedback endpoint is approved, these actions use explicit public repository links and local copy behavior. The UI must not imply that a vote or comment was stored.

Cross-link cards share compact variants for documentation, public RFC, release, issue, status incident and source repository. Missing relationships render nothing.

## System states

Implement states that have a real path in the static product:

- empty public catalog or section
- no search results
- clipboard unavailable
- localized 404
- moved page
- archived version
- missing translation with English fallback
- stale translation
- public source unavailable
- invalid deep link
- JavaScript-disabled search fallback while static content remains readable

Defer skeleton, offline cache, stale cache, partial remote panels and remote feed failure until a runtime dependency creates those states.

## Responsive contract

Approved viewports:

- 1440 × 900
- 1024 × 768
- 768 × 1024
- 390 × 844
- 320 × 720

Rules:

- desktop product navigation remains 258 px
- the right table of contents collapses before the product sidebar
- below 720 px the product sidebar is a modal drawer
- product and version remain visible at the top of the drawer
- search stays one action away
- tables and code scroll inside their own bounds
- copy actions stay outside horizontal source scrolling
- Quick Start summary becomes collapsible and follows the step content naturally
- Lux never overlays prose, controls or source

## Accessibility contract

- semantic heading hierarchy and landmarks
- skip link
- visible focus
- 44 px minimum mobile targets
- keyboard-operable selectors, palette, drawers and details
- dialog focus trap, Escape close and opener focus restoration
- text or icon in addition to semantic color
- sufficient light and dark contrast
- reduced motion
- terminal and copy live-region labels
- static reading path without JavaScript
- no critical control hidden at smaller widths

## Verification and visual evidence

Keep current implementation screenshots as historical evidence. Do not overwrite a baseline merely to pass a comparison.

For each implementation slice:

1. render reference and implementation at identical approved viewports
2. capture the current screen
3. produce a visual diff
4. run focused interaction and accessibility checks
5. approve the new baseline explicitly

Automated coverage must preserve existing version, locale, clipboard, mobile drawer, table-of-contents and public-boundary tests and add focused checks for product selection, RFC publication boundaries, search keyboard behavior, provenance states and moved routes.

## Delivery sequence

1. Consolidate local fonts, tokens and the shared shell.
2. Add stacked product and version selectors to the sidebar and drawer.
3. Upgrade terminal and content variants.
4. Extend the shared article template and provenance.
5. Refine global and product homes.
6. Refine Quick Start without changing its command contract.
7. Add the independent public RFC catalog, validator, index and article.
8. Add local search over Docs and public RFCs.
9. Integrate real system states, feedback links and relationships.
10. Complete responsive, accessibility and visual-regression verification.

Each slice must remain independently deployable and preserve the existing public routes.

## Completion criteria

- product and version selectors are stacked at the top of the sidebar and mobile drawer
- switching version preserves a compatible article and otherwise opens the target version home
- switching product opens the target product stable home
- no product version appears as a global Docs version
- the global search trigger performs real local search
- `/rfcs` is backed by independently authored, explicitly public content
- no private RFC vault data is read, transformed, counted or indexed
- article, terminal and Quick Start improvements use confirmed public product facts
- every implemented state has a real occurrence path
- the existing locale, version, clipboard and accessibility contracts remain passing
- visual evidence is approved at all five viewports

## Deferred work

- Changelog redesign or implementation
- Kit landing changes
- federated cross-domain search
- remote feedback storage
- remote metadata panels
- speculative loading and offline states
- placeholder product sections or documentation routes

These are added only when a real public contract or published content requires them.
