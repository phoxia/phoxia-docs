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
- The desktop global header centers a 420 px documentation search action independently of the brand and utility controls. Below 760 px it becomes a compact 44 px icon trigger.
- Shared Documentation uses four equal-width cards with real Getting Started, Public RFCs, Contributing and Support destinations. Lucide icons describe these actions; Lux remains expressive artwork.
- The ecosystem home renders only the four newest release activities. `Show all` opens the complete localized Activity index, whose entries preserve locale and stable product versions.
- Product availability badges center their labels in a fixed-height status area across responsive card sizes.
- Quick Start exposes a visible return action. A same-origin Docs link remembers its source for one visit; direct access falls back to the selected version's Kit home.
- Latest Kit Skills and Project lifecycle guides begin with choice tables. Governance guides begin with applicability, output, authority and completion criteria. Their links resolve to exact Skills, Workflow and Visual Fidelity Reference sections; archived manifests retain their original revisions.
- The complete Activity index places local text search beside a native All, Releases or RFCs type selector. Controls stack at 700 px and below.
- Activity type is a right-aligned textual badge, never a color-only signal. Filtered empty states remain visible and localized.
- Every Shared Documentation index exposes a 44 px localized return path to Docs. RFC articles retain their separate return to the RFC index.
- The RFC index uses only its local text and status filters. Global documentation search remains in the centered header.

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

Responsive review covers 1440 × 900, 768 × 1024, 390 × 844 and the supported minimum 320 × 720 viewports. At each size, search, Shared Documentation, Activity, status badges, Quick Start return navigation and guided article tables must remain readable and reachable without page-level horizontal overflow.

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

## Pending guided-navigation review captures

The following production captures remain outside the repository in `/tmp/phoxia-docs-guided-review-2026-07-15/`. All were inspected after the narrow-table correction. They are review evidence, not approved baselines.

| Capture | Viewport | SHA-256 |
| --- | --- | --- |
| `global-home-1440x900.png` | 1440 × 900 | `90f75544ae9af129c016964a9a3d9dae218672d9196abb48621fbf99ac855e5e` |
| `global-home-768x1024.png` | 768 × 1024 | `729d69edca8abfffb49b22928e02ccf3d4c0bf17a29f5b15a98c556e266151de` |
| `global-home-390x844.png` | 390 × 844 | `8b033762b33e892d63853c02bad95830c13ea4e0b38f20c489ae87aaa1853968` |
| `global-home-320x720.png` | 320 × 720 | `a5bb213f93b40b774965ad72e09a8d30cb05727ad88daae779441d33e7320de4` |
| `activity-index-1440x900.png` | 1440 × 900 | `e454a849f9badc8dc4c0e8fc35f63e8ee4bd9c1cc4e509e09016d62ca6dfd15e` |
| `activity-index-768x1024.png` | 768 × 1024 | `b852f39d7ef504761ca4172360cd56cb2755f108302440aeb99d44b381f37f92` |
| `activity-index-390x844.png` | 390 × 844 | `6d2fba1f497876f19fb597abbf656641205a7c102335db62784a092ec5b54e89` |
| `activity-index-320x720.png` | 320 × 720 | `26add629ff44a0e6de8192d3e3542f0d09daab54bcaccf37b1e07735e47be36b` |
| `getting-started-1440x900.png` | 1440 × 900 | `f3bb32891b3133c8c2f39890a83a82c6d450435b5aca2832d987773e706b5104` |
| `getting-started-768x1024.png` | 768 × 1024 | `107f2b3944575c90792d5968b154a2467f9401c11533a9176ac22e09f58df2ed` |
| `getting-started-390x844.png` | 390 × 844 | `230ace7f4d3be4d1bb4b416bb5937632e305f83c419bca6dff977be5b4278ecb` |
| `getting-started-320x720.png` | 320 × 720 | `53024b4793043edcc7d2e345e08fb3198140e262123af5414ba0764791c777f3` |
| `skills-guide-1440x900.png` | 1440 × 900 | `bea4f4eb8a66f28346a355fab351f447e5d13166aa068035c521b40580b01bb0` |
| `skills-guide-768x1024.png` | 768 × 1024 | `33f63d2e1098143a042a9adb960619d1af7d779f5248be95e4d779ea68032982` |
| `skills-guide-390x844.png` | 390 × 844 | `81503ea3fe6c68668fdbaff4613e36ab815c58d26401474394e49cbb9c4f8d4f` |
| `skills-guide-320x720.png` | 320 × 720 | `19a846cbe124669a029d6887cf08fbaa2e482cdf311d76d82537bb25fc0b2541` |
| `governance-guide-1440x900.png` | 1440 × 900 | `eef4b8bde9d229bb34ccbf4f6f02217608224195cf0e77e5a2065d77a1b3c55d` |
| `governance-guide-768x1024.png` | 768 × 1024 | `e7b476a81d7aba1c875fdbb5b526d42467d8becd9aeaa8a1126fc155ced6a37d` |
| `governance-guide-390x844.png` | 390 × 844 | `9351ffb2cab183fcec23c2291ec9e6f0464eddbe7304a1544c4071dfd84e49ce` |
| `governance-guide-320x720.png` | 320 × 720 | `657ad25b26faed0387587d4e300c190c9a0d2c1a79a56389a3e8c7fbc26f1ba2` |
| `quick-start-referrer-1440x900.png` | 1440 × 900 | `474a81adb3f472af46faa0d049dc305722bbd0afef98fd2494c109475989a14d` |
| `quick-start-referrer-768x1024.png` | 768 × 1024 | `8854a2799c61a3647170466f7d792c1b9500c803afb9d6e063a350bce2d7c125` |
| `quick-start-referrer-390x844.png` | 390 × 844 | `e772d0e8a9bfa76b74742455a63b6d2a2e25b6195ed19422956f9bd41a8db860` |
| `quick-start-referrer-320x720.png` | 320 × 720 | `11abe42b360fcaf1bddc4568506ec1d9ef57bb0a4e16f6674806b1181c382160` |
| `quick-start-direct-1440x900.png` | 1440 × 900 | `966718e06c9a191797995b052d92793bab382c910b3242800d32f592c7a73d66` |
| `quick-start-direct-768x1024.png` | 768 × 1024 | `13b2f50ad501bbc2d353971bd673bc3c00362e00cc3f29a9435fd36bb00abdfc` |
| `quick-start-direct-390x844.png` | 390 × 844 | `dad14594fe9a8cc8e84892290072a094ef2a217f25cb2cfdc22687ca43c85506` |
| `quick-start-direct-320x720.png` | 320 × 720 | `8164bb3dab6505e9e86d3a9c88e23118c4d695379cf6af4aa599807b2bbc8654` |

## Pending Activity and shared-navigation review captures

The following inspected production captures remain outside the repository in `/tmp/phoxia-docs-activity-review-2026-07-15/`. They are review evidence, not approved baselines.

| Capture | Viewport | SHA-256 |
| --- | --- | --- |
| `activity-1440x900.png` | 1440 × 900 | `67947a9c65672a55300990536c33ace5d58e31b587f4c0a44806dfc7c3326a8e` |
| `activity-320x720.png` | 320 × 720 | `be5e38b21acfd0e0b85082b9a3f8628376711974b3c14e8a01b40391ed06e8c5` |
| `activity-pt-BR-1440x900.png` | 1440 × 900 | `27e65887aab9b450b35197b3d89b206ebfdbc29c77b39f5be73a71b86a62da01` |
| `activity-pt-BR-320x720.png` | 320 × 720 | `bc31609beff4273bb77016ef3a5412cc0584ee2697de926089b40bfd365f81f9` |
| `rfcs-1440x900.png` | 1440 × 900 | `fcc77b6af5597cfaca2a39b7106761a6dbff607cdd255bb18a3cb750fb80c4f1` |
| `rfcs-320x720.png` | 320 × 720 | `13f9308e046f3edee69fe1d2fd78a628d47430967743267059e1d76caf2f3c04` |
| `getting-started-1440x900.png` | 1440 × 900 | `6c3b84a0bae80e28efd43b5a8b9bd80757936d04a047b622618c7b454f92d0e3` |
| `getting-started-320x720.png` | 320 × 720 | `eea6f8a269bf6f5333a7430067ce65a536020ac4274149d7716d4d224167430a` |
| `contributing-1440x900.png` | 1440 × 900 | `a436ac456c107b88435dea5db64059352deb1759838d467b9e5649dc38217398` |
| `contributing-320x720.png` | 320 × 720 | `c55fd3935bde5d4e650e23d4a71530d667f4cf51e4be0fa50f51bb19d6dd230b` |
| `support-1440x900.png` | 1440 × 900 | `5a3b9b1ca4700843435a37158f3eee0e5d3f1bad6f948fdf44685d087bdefeda` |
| `support-320x720.png` | 320 × 720 | `1575c1c2ac84e7dd3eb23bad17840c61ae25d14e71428d40ff5c26e22ec15d77` |
