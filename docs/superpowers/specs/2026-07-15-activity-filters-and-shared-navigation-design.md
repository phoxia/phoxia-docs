# Activity filters and shared navigation design

Status: proposed

## Objective

Make the complete Activity index useful as public history grows, remove the redundant global-search action from the RFC index and give every Shared Documentation destination a consistent route back to Docs.

## Activity index

The Activity index combines two existing public sources:

- released product versions from the public product manifests;
- approved public RFC entries from the public RFC catalog.

The page keeps filtering as local Svelte state. A text search matches the activity title, description, date and type. A native select offers only `All`, `Releases` and `RFCs`. No query parameters, persistence, analytics or shared filter abstraction are added.

Items remain ordered newest first. Releases use their release date; RFCs use their updated date. Each item shows its type as a badge at the right edge. The existing release description distinguishes stable and archived documentation. RFC entries use their public abstract. When filtering returns no item, the page renders a localized filter-specific empty state instead of the global catalog-empty message.

The ecosystem home remains unchanged and continues to show the four newest releases. Public RFC activity appears only in the complete Activity index until an approved RFC exists and a separate home-feed decision is made.

## RFC index

The RFC index retains its local text search and status select. The `Search all documentation` action beside the status select is removed in English and Portuguese. The controls become a two-column search-and-status layout on wide screens and remain stacked on narrow screens.

## Shared Documentation return path

Getting Started, Public RFCs, Contributing and Support receive the same visible localized `Back to Docs` link already used by Activity:

- English destinations return to `/`;
- Brazilian Portuguese destinations return to `/pt-BR`.

The link appears before each page eyebrow or heading and retains a 44 px minimum target. RFC article pages keep their existing `All RFCs` navigation because it serves a different level of hierarchy.

## Accessibility and responsive behavior

- Search inputs have visible labels and use native `type="search"`.
- Type and status filters use native selects with visible labels.
- Type badges are text, not color-only indicators.
- Activity cards remain complete links with an unambiguous accessible name.
- Controls stack at 700 px and below.
- Empty results are visible text and do not open the global search dialog.

## Verification

Browser tests cover:

- Activity rendering releases and the RFC type option;
- text and type filtering, including the localized empty state;
- right-aligned type badges;
- removal of the RFC global-search button;
- localized `Back to Docs` links on all four Shared Documentation destinations;
- the existing four-release home summary remaining unchanged.

The full repository verification remains the completion gate. No public RFC is created, numbered or inferred by this change.
