# Versioned and localized documentation design

Status: approved

Date: 2026-07-14

## Outcome

Make Phoxia Docs easy to follow, visually match the approved Kit references, expose immutable product documentation by version in canonical URLs, and provide complete English and Brazilian Portuguese content.

The first supported product versions are:

- Phoxia DevKit 1.0.0, 1.0.1 and 1.0.2
- Phoxia Auditlog 0.1.0

## Evidence and current gaps

The current portal has one English-only Kit catalog, Portuguese routes that fall back to English, and a hard-coded `v1.0.0` label. Its article renderer applies 42 pixels of top padding to code blocks so the absolute Copy button does not overlap the code. This makes consoles appear to skip the first line. The mobile layout places the full documentation navigation before the article.

The approved visual references are:

- `KitArticle.dc.html`, SHA-256 `a16a8789a275bb98f727cedae53538b1a795d198aeace771c48aeb7a84e8bf5b`
- `KitDocsHome.dc.html`, SHA-256 `108cc51514e9ec0d7b1aee80cd9110f756c9556561220a1b76073f52f3ccb2f5`
- `QuickStart.dc.html`, SHA-256 `530a43b747f98789fff8c118b8d48f74a228c9fc8133624e0fbad521c896feb3`

Release evidence exists in `phoxia-changelog`. Product documentation and manifests exist in `phoxia-kits/devkit`. Auditlog 0.1.0 evidence exists in the crate manifest, public API, README, changelog and Feature Record in `phoxia-auditlog`.

## Canonical URLs

Product documentation uses explicit versions in the path:

```text
/kit/1.0.2
/kit/1.0.2/installation
/pt-BR/kit/1.0.2
/pt-BR/kit/1.0.2/installation
/auditlog/0.1.0
/pt-BR/auditlog/0.1.0
```

Unversioned product routes redirect to the latest published version for that product. The redirect preserves the locale. Existing unversioned Kit article routes redirect to the equivalent article in the latest published version.

`/<product>/latest` is a second convenience alias for the product's latest published version. It also redirects to the exact canonical version URL, including locale and article when present. The catalog declares one `latestVersion` per product, and validation requires it to equal the last published version in that product manifest.

The version selector lives at the top of the left documentation navigation and shows the current context as `Kit v1.0.2` or `Auditlog v0.1.0`. It changes the URL, keeps the current article when that article exists in the target version and otherwise opens the target version overview with an explicit availability notice. On mobile it remains inside the documentation navigation drawer.

The language selector preserves product, version and article. English remains on the unprefixed route and Brazilian Portuguese uses `/pt-BR`.

## Changelog integration

Links from Phoxia Changelog to Phoxia Docs preserve both the release version and the Changelog locale. English release routes use the canonical `docsUrl` unchanged. Brazilian Portuguese release routes add `/pt-BR` before the canonical Docs path:

```text
https://changelog.phoxia.org/kit/releases/1.0.2
  -> https://docs.phoxia.org/kit/1.0.2

https://changelog.phoxia.org/pt-BR/kit/releases/1.0.2
  -> https://docs.phoxia.org/pt-BR/kit/1.0.2
```

Release JSON keeps one canonical English `docsUrl`. A shared Changelog URL helper derives the localized URL at render time for both release cards and release details. It localizes only URLs owned by `docs.phoxia.org`; third-party documentation URLs remain unchanged.

Changelog derives a `latest` badge from its release catalog for the newest release of each product. The badge is not stored in release JSON, so publishing a newer release moves it automatically.

The Auditlog 0.1.0 release record changes its primary `docsUrl` from docs.rs to `https://docs.phoxia.org/auditlog/0.1.0` when the new page is available. The docs.rs API reference remains linked from the Auditlog documentation.

## Content model

A single typed catalog owns products, stable versions, version manifests, navigation groups and document revisions. A document revision contains an explicit translation object:

```ts
translations: {
  en: { title, description, source },
  "pt-BR": { title, description, source }
}
```

Long content remains in Markdown files referenced by `source`. This keeps translation metadata explicit without placing long prose inside TypeScript or JSON strings.

Each released product version points to a frozen manifest of document revision identifiers. Unchanged versions may reference the same immutable revision. Changed content receives a new revision, so newer documentation cannot silently alter an older release.

The initial catalog requires both supported locales for every global page and every released document. The renderer retains an explicit English fallback for future incomplete translations, but no initial page intentionally relies on it.

## Content provenance

Kit 1.0.0 uses the documentation baseline created before the 1.0.1 and 1.0.2 changes. Kit 1.0.1 adds only documentation-governance behavior supported by its release record and managed project instructions. Kit 1.0.2 adds only release tooling and manifest-integrity behavior supported by its changelog, package manifest and scripts.

Auditlog 0.1.0 covers installation, quick start, configuration, macros, data model, operation, failure behavior and security boundaries. Claims and examples must be supported by the 0.1.0 crate source, README, changelog or Feature Record.

Facts, evidence and limitations remain distinct. Missing historical behavior is declared instead of inferred.

## Visual contract

The implementation follows the approved references for typography, spacing, surfaces, borders, light and dark colors, grouped navigation and responsive structure.

The documentation header contains the Phoxia Docs identity, language and theme controls. Product and version context belong to the left navigation. The language dropdown contains only `English` and `Português`, with a compact content-sized surface.

The left navigation is grouped and color-coded. Product-version homes show a beginner path and category cards. Articles include breadcrumbs, a summary, version metadata, a table of contents, related navigation and previous/next links.

On narrow viewports, documentation navigation and the table of contents use drawers. The article remains the primary content and is not preceded by the complete sidebar.

## Interactive Quick Start

The Kit Quick Start follows the approved `QuickStart.dc.html` layout: a concise introduction, Recommended and Customize modes, ten readable decision steps, a sticky or collapsible setup summary, warnings, a selectable generated command and verification guidance.

The HTML reference is visual evidence, not CLI authority. The generated command remains based on the real DevKit 1.0.2 help and starts with `npx @phoxia/devkit init`. Only supported values are emitted: `--targets`, `--profile`, `--mode`, `--vendor-skills` and `--dry-run`. Reference-only values such as `phoxia/starter`, singular `--target`, `--no-backup` and `npx phoxia-devkit` are not copied.

Nothing executes in the browser. Clipboard failure keeps the command selected for manual copying, and Portuguese translates interface prose without translating commands or option values.

## Rich documentation blocks

The existing safe Markdown renderer remains the rendering boundary. It gains the smallest syntax needed for the approved reference:

- terminal commands and expected output
- notes, tips, warnings, security, compatibility, migration and danger callouts
- file trees and generated-file examples
- diffs

Every code or console block has a separate header bar. Its label stays on the left and Copy is positioned on the right. The `pre` content begins with normal 14-pixel padding, so the first source line is always the first visible code line.

Copy retains the accessible live status and manual-selection fallback already covered by tests.

## Global localization

The same translation-object rule applies to the global home, Quick Start, RFC placeholders, headers, navigation labels, notices, metadata and error copy. Locale changes preserve the equivalent route whenever it exists.

The global product directory contains exactly four products: Phoxia Kit and Phoxia Auditlog as available versioned documentation, plus Phoxia Watch and Phoxia Tools marked planned. Phoxia ID, Phoxia Archive, Pulse, Identity and Storage are not displayed.

`Getting started with Phoxia` is a real shared guide at `/getting-started` and `/pt-BR/getting-started`. It explains the ecosystem entry points and directs readers to Kit, Auditlog, Changelog and public RFCs without claiming unavailable products.

Recent activity is derived at build time from the released versions already present in the Docs product catalog, sorted newest first. It displays the exact product, version and date, links to that version's documentation and offers a Changelog link. It does not fetch at runtime or duplicate Changelog release JSON.

## Lux and motion

`@phoxia/lux` 0.1.1 is already installed. Docs imports its SVG expressions through the package so Vite emits local immutable assets in the static build; no CDN request or installation step is added. Lux's SVG motion is the only animation in the documentation experience, and its existing `prefers-reduced-motion` behavior remains intact.

## Failure handling

Unknown products, versions, articles and unmatched paths render one shared localized 404 surface. It keeps the normal Phoxia Docs header and centers `404`, a short explanation and one primary CTA. English uses `Back to home` linking to `/`; Brazilian Portuguese uses `Voltar para o início` linking to `/pt-BR`. The static adapter generates `404.html` so the deployment host can serve the same design for paths that were never prerendered.

The root error surface also uses a short localized generic message for non-404 failures rather than incorrectly labeling every error as a missing page. Invalid catalog entries fail validation during tests and builds. Missing source files fail the build. A missing target article during version switching opens the target overview and explains the availability difference.

Clipboard denial selects the code and announces the manual copy action. Blocked theme storage continues to use the system theme without preventing navigation.

## Accessibility and responsiveness

All interactive controls remain keyboard reachable and expose their expanded or selected state. Menus close on Escape and outside interaction. Focus indication, reduced motion, semantic headings, table headers, live copy status and minimum touch targets are preserved.

Desktop, tablet and mobile screenshots use the same viewports as the existing Playwright configuration: 1440 by 900, 768 by 1024 and 390 by 844.

## Verification

Unit coverage validates:

- product, version and document identity uniqueness
- stable-version targets
- complete English and Brazilian Portuguese translations
- valid local sources and immutable revision references
- Markdown sanitization and rich block rendering

Browser coverage validates:

- unversioned redirects to the latest published release
- `/latest` aliases redirecting to the exact latest version
- product, version, locale and article preservation
- left-navigation product/version selector and mobile-drawer placement
- Changelog-to-Docs links preserving release version and locale
- one derived Changelog `latest` badge per product
- localized 404 copy and home CTA for English and Brazilian Portuguese paths
- generated static `404.html`
- the exact compact language options
- grouped navigation and mobile drawers
- code beginning on its first line
- Copy positioned at the right of the console header
- clipboard fallback and live status
- real CLI command generation across Quick Start choices
- exactly four global product cards and release-derived recent activity
- localized Getting Started routes
- locally built Lux assets and no non-Lux animation
- deployable localized routes for every released version

Visual verification records baseline and implementation screenshots at identical viewports and does not replace a baseline merely to make a test pass.

The full completion gate is `npm run verify`.

## Deliberate exclusions

Search and feedback controls are excluded because their approved design and real behavior are not available yet. No inactive or decorative controls are added. The versioned catalog allows them to be introduced later without changing the URL or content model.
