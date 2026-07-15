# Phoxia Docs visual contract

Status: implemented and captured on 2026-07-14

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
- The product/version control is the first control in the left navigation and reads `Kit v1.0.2` or `Auditlog v0.1.0`.
- Versions appear newest-first. The current latest version has a visible `latest` label.
- At 720 px and below, the left navigation becomes a modal drawer. It closes with Escape and restores focus to its opener.
- Article groups use stable semantic accent colors for start, workflows, architecture, governance, release and reference.
- Consoles have a separate label header. Source starts without a synthetic blank line. Copy is absolutely positioned at the header's right edge.
- Article navigation exposes previous and next documents after the content.
- Language choices contain only `English` and `Português`; locale switches preserve product, version and article.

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
- Markdown is escaped before rendering; only the documented inline structures, tables, callouts and HTTPS links are emitted.
- The 404 page offers a localized route back to the locale home.

## Captured implementation

| Capture | Viewport |
| --- | --- |
| `design/screenshots/home-desktop.png` | 1440 × 900 |
| `design/screenshots/kit-home-desktop.png` | 1440 × 900 |
| `design/screenshots/kit-article-desktop.png` | 1440 × 900 |
| `design/screenshots/quick-start-desktop.png` | 1440 × 900 |
| `design/screenshots/article-mobile-pt-BR.png` | 390 × 844 |

Captures use the production static build through local Vite preview. Future visual-regression baselines require explicit approval before replacing these files.
