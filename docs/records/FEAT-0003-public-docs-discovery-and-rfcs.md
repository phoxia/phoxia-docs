# FEAT-0003: Public documentation discovery and RFCs

Status: implemented

## Objective

Make product documentation easier to discover, prepare an explicit public RFC experience and cover reachable documentation states without adding a backend or exposing internal decision material.

## Public contract

- Product and version selectors remain stacked in the documentation sidebar and mobile drawer.
- Selector menus close on selection, Escape, outside click and when the other selector opens.
- Search opens from visible triggers or `Control/Command+K`, operates entirely on a static public index and stores no query data.
- Search projects only the latest released product documents and explicitly approved public RFC catalog entries.
- English routes remain canonical. Brazilian Portuguese results preserve `/pt-BR`, product, version and article.
- Public RFC routes expose only committed catalog entries. With no approved entries, the index renders a truthful empty state.
- Article pages expose version, release date, reading time, public source, issue reporting and a permanent-link action.

## RFC publication boundary

Public RFC sources are independently authored under `content/rfcs/` and require maintainer approval before catalog publication. The internal decision vault is not a source, dependency or build input. Unpublished numbers, titles, relationships and translations are omitted completely.

English RFC text is canonical. A Portuguese translation is published only when explicitly present and reviewed; otherwise the article uses the shared English-fallback notice.

## Search and state behavior

The search catalog is produced at build time with deterministic local ranking. Scope filters cover all content, the current product, RFCs, CLI and API. The native dialog restores focus, supports arrow keys, Enter and Escape, and renders localized suggestions or no-results state only while open.

Reachable states include archived product versions with a path-preserving stable action, translation fallback, clipboard failure, public RFC empty state, search no-results and localized 404 pages with home and search actions. No speculative loading, remote failure, offline cache or stale-cache UI is included.

## Accessibility and responsive contract

- Desktop product navigation is 258 px with a bounded article and sticky table of contents.
- The table of contents collapses before the sidebar; at 720 px and below navigation moves to a focus-restoring modal drawer.
- Search and Quick Start controls keep 44 px targets at the 320 px supported minimum.
- Code overflow stays inside its `pre`; Quick Start summary is not sticky on mobile.
- Reduced motion removes nonessential animation without hiding state.

## Evidence

`npm run verify` passed on 2026-07-15 with 32 unit tests, zero Svelte diagnostics, a successful static build, validation of 484 generated public artifacts and 118 passing Playwright scenarios with 5 intentional viewport skips. Temporary production captures and hashes are recorded in `design/VISUAL-CONTRACT.md`; existing baselines remain unchanged pending maintainer approval.

## Guided navigation amendment

The global header makes documentation search the primary centered desktop action and preserves a compact accessible mobile trigger. Shared Documentation links to real Getting Started, RFC, Contributing and Support routes. Recent Activity shows four entries and links to a localized complete index.

Latest Kit Skills, Workflow and Governance guidance now explains applicability, expected output and authority before linking to stable Reference sections. Archived Kit manifests keep their original article revisions. Safe article links remain limited to HTTPS, root-relative Docs paths and same-page fragments.

Quick Start exposes a same-origin return path with a versioned Kit-home fallback. Product availability badges and shared cards retain centered, responsive geometry. Lucide icons identify navigation actions while Lux remains reserved for expressive product artwork.

The amended implementation was verified on 2026-07-15 with 35 passing unit tests, zero Svelte diagnostics, a successful static build, validation of 506 generated public artifacts and 151 passing Playwright scenarios with 5 intentional viewport skips. Guided review captures cover 1440 × 900, 768 × 1024, 390 × 844 and 320 × 720 without changing approved baselines.

## Activity filtering amendment

The complete localized Activity index combines released product versions and approved public RFC catalog entries. Native local search and type filters cover All, Releases and RFCs without persistence, analytics or URL state. RFC catalog validation remains server-side; routes pass only serialized public entries to the local filter. The ecosystem home remains a four-release summary.

Shared Documentation destinations expose a localized route back to Docs. The RFC index retains only its local text and status filters; global documentation search remains available from the centered header.

The amendment was verified on 2026-07-15 with 35 passing unit tests, zero Svelte diagnostics, a successful static build, validation of 506 generated public artifacts and 163 passing Playwright scenarios with 5 intentional viewport skips.
