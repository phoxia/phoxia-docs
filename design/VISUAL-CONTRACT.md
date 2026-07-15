# Phoxia Docs visual contract

Status: evolved on 2026-07-15; existing baselines preserved and new review captures pending approval

## Approved references

| Surface | Local evidence | SHA-256 |
| --- | --- | --- |
| Documentation article | `design/references/KitArticle.dc.html` | `a16a8789a275bb98f727cedae53538b1a795d198aeace771c48aeb7a84e8bf5b` |
| Documentation home | `design/references/KitDocsHome.dc.html` | `108cc51514e9ec0d7b1aee80cd9110f756c9556561220a1b76073f52f3ccb2f5` |
| Interactive Quick Start | `design/references/QuickStart.dc.html` | `530a43b747f98789fff8c118b8d48f74a228c9fc8133624e0fbad521c896feb3` |
| Reference support script | `design/references/support.js` | `ae4f0ac8449655e17cca1e3b179effcb6817a3b0d8dc47f112a9c39c25c39fd7` |

The downloaded files are inert design evidence and are not shipped as executable application routes. Product commands and content are verified against released repository evidence, not copied from placeholder reference copy.

## Layout and interaction

- Desktop documentation uses a 258 px sticky product navigation, a bounded article column and a sticky table of contents.
- Product and version are separate stacked selectors at the top of the left navigation and mobile drawer.
- Versions appear newest-first. The current latest version has a visible `latest` label.
- Product and version menus close after selection, when the other selector opens, on Escape and on an outside click.
- At 720 px and below, the left navigation becomes a modal drawer. It closes with Escape and restores focus to its opener.
- Article groups use stable semantic accent colors for start, workflows, architecture, governance, release and reference.
- Consoles have a separate label header. Source starts without a synthetic blank line. Copy is absolutely positioned at the header's right edge.
- Article navigation exposes previous and next documents after the content.
- Article headers expose the selected version, release date, reading time and public source. Archived releases link to the stable version while preserving the article path.
- Language choices contain only `English` and `Português`; locale switches preserve product, version and article.
- Product homes group released documents by the existing catalog domains. The beginner path remains derived from the released `start` group.
- Quick Start defaults to a read-only Recommended presentation. Customize edits the same supported CLI options and command; impact categories never infer repository files.

## Public RFC and search boundary

- The public RFC index is backed only by `src/lib/content/rfcs.ts` and independently authored sources committed under `content/rfcs/`.
- The internal decision vault is never read, scanned, counted, transformed or included in build inputs. The production public RFC catalog is intentionally empty until separately approved content is committed.
- RFC routes render a truthful empty state now and are prepared to prerender only catalog entries later.
- Search is a build-time projection of the latest public product manifests and approved public RFC catalog. It has no network service, persistence or analytics.
- A single native dialog opens from the header, ecosystem home, mobile drawer, RFC index or `Control/Command+K`. It restores focus and supports scope filters, arrow navigation, Enter and Escape.

## Tokens and typography

The implementation uses the repository theme tokens in `src/app.css`. Product typography uses the packaged Geist, Inter and JetBrains Mono assets. Lux assets come from the installed `@phoxia/lux` package and are emitted as local static build assets.

## Motion

The only intentional page animation is the Lux float on the ecosystem home. `prefers-reduced-motion: reduce` disables it. Navigation, content and copy controls do not depend on motion.

## Accessibility

- Page titles follow `Phoxia • Page`.
- Header, documentation, breadcrumb, article and pagination landmarks have accessible names where needed.
- Pointer controls use a minimum 44 px target on mobile.
- Theme and locale controls expose current state.
- Copy failures select the source and announce the manual keyboard action.
- Search exposes a localized no-results state and does not render result content while closed.
- Interactive search and Quick Start controls remain at least 44 px at the 320 px viewport.
- Markdown is escaped before rendering; only the documented inline structures, tables, callouts and HTTPS links are emitted.
- The 404 page offers localized home and documentation-search actions, including invalid product deep links.

## Captured implementation

| Capture | Viewport |
| --- | --- |
| `design/screenshots/home-desktop.png` | 1440 × 900 |
| `design/screenshots/kit-home-desktop.png` | 1440 × 900 |
| `design/screenshots/kit-article-desktop.png` | 1440 × 900 |
| `design/screenshots/quick-start-desktop.png` | 1440 × 900 |
| `design/screenshots/article-mobile-pt-BR.png` | 390 × 844 |

Captures use the production static build through local Vite preview. Future visual-regression baselines require explicit approval before replacing these files.

## Pending 2026-07-15 review captures

These files remain outside the repository in `/tmp/phoxia-docs-visual-review-2026-07-15/`. They were captured from the production static build at source commit `83cf1fc54133627f80336c5398b29d7365d8ae5c` plus the uncommitted responsive closure. They are review evidence, not baselines.

| Capture | Viewport | SHA-256 |
| --- | --- | --- |
| `global-home.png` | 1440 × 900 | `cae5a62e94ab8d382eb3fac977079c3a748b1f027fdca0435e4cac8678257134` |
| `kit-home.png` | 1440 × 900 | `3f2ccd452be6a155d7f8f539cbde333e035e54342531a94e37e84abc36344dfb` |
| `kit-article.png` | 1440 × 900 | `bd270e0411d7b72e5c539f07d1518a369a41b177ae86a0643b2d09685a548204` |
| `quick-start.png` | 1440 × 900 | `b75cbc5d839279c4cba87ec97af25d11723a69640c079ca431befbe8b38116fd` |
| `rfc-index.png` | 1440 × 900 | `ae1f76963298044aef015c297c896b90116a55bf5cba3a3c73529e418ced7184` |
| `search-open.png` | 1440 × 900 | `d91f3c0334ca5fdbd054a6d12529d2fdba5ffe64c92f9dec8ab0b5829c72b349` |
| `mobile-drawer.png` | 390 × 844 | `935c1178af53b1c7899020b2f6f44c644834210aedc8ef91fabd570a04499e86` |
| `archived-version.png` | 1440 × 900 | `4787bd0a58da537b800b7746f978b230e8495291a503f477a3a742013ae5b8ce` |
| `localized-404.png` | 390 × 844 | `2ad3defc2c70928ce9590403507c65ab807236a1e7701ad4288e1f8ca4307b46` |
