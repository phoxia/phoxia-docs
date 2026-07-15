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
