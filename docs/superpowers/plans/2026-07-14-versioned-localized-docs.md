# Versioned and Localized Documentation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish immutable English and Brazilian Portuguese documentation for Kit 1.0.0, 1.0.1, 1.0.2 and Auditlog 0.1.0 with canonical versioned URLs, reference-matched reading and error surfaces, and locale-preserving Changelog links.

**Architecture:** A typed product catalog maps released versions to immutable document revisions whose `translations` objects reference Markdown sources. SvelteKit prerenders semver-matched product/version routes, while unversioned and `/latest` aliases redirect to the latest published version and the static adapter emits the shared localized 404 fallback. The existing safe Markdown renderer gains a small set of GitHub-style callouts and labeled fenced-code blocks; no Markdown dependency or i18n framework is added.

**Tech Stack:** Svelte 5, SvelteKit 2, TypeScript 5, Node test runner, Playwright, native CSS, existing `lucide-svelte` and `@phoxia/lux`.

## Global Constraints

- English uses unprefixed routes; Brazilian Portuguese uses `/pt-BR`.
- Canonical product documentation URLs contain the exact release version.
- Released version manifests and document revisions are immutable.
- Every initial page has complete `en` and `pt-BR` translations.
- Use `Phoxia • Page` for page titles and avoid em dashes in normal product copy.
- Preserve keyboard operation, focus indication, reduced motion, live copy status and 44-pixel touch targets.
- Do not add dependencies, search controls or feedback controls.
- Preserve the user's existing `package.json` change in `phoxia-docs`.
- Preserve the user's untracked `content/releases/auditlog/0.1.0.json` in `phoxia-changelog`; change only its `docsUrl` after the Docs route passes.
- Keep external network access disabled.

---

## File Structure

### phoxia-docs

- `src/lib/content/products.ts`: product/version/revision types, catalog data and route helpers.
- `src/lib/content/products.test.ts`: catalog, immutability and route-helper tests.
- `src/lib/content/article.ts`: safe Markdown rendering and product/version article loading.
- `src/lib/content/article.test.ts`: sanitizer and rich-block regression tests.
- `src/params/semver.ts`: route matcher for exact `x.y.z` versions.
- `src/lib/components/DocsHome.svelte`: shared product-version overview.
- `src/lib/components/DocsNav.svelte`: grouped product/version navigation and mobile drawer content.
- `src/lib/components/ArticlePage.svelte`: shared article shell and rich-block styles.
- `src/lib/components/Header.svelte`: Phoxia Docs identity plus compact locale and theme controls.
- `src/lib/components/GlobalHome.svelte`: shared localized global home.
- `src/lib/components/GettingStarted.svelte`: localized ecosystem entry guide.
- `src/lib/components/QuickStart.svelte`: localized interactive Kit Quick Start.
- `src/lib/components/RfcComingSoon.svelte`: localized RFC coming-soon page from one translation object.
- `src/routes/[product]/[version=semver]/**`: English versioned product routes.
- `src/routes/pt-BR/[product]/[version=semver]/**`: Portuguese versioned product routes.
- `src/routes/+error.svelte`: shared localized 404 and generic error surface.
- `svelte.config.js`: emit `build/404.html` for unmatched static paths.
- `content/<product>/revisions/<revision>/<locale>/*.md`: immutable localized Markdown revisions.
- `design/references/` and `design/screenshots/`: approved references and rendered comparison artifacts.
- `docs/records/FEAT-0002-versioned-localized-documentation.md`: durable capability record.

### phoxia-changelog

- `src/lib/releases/docs-url.ts`: locale-aware Docs URL helper.
- `src/lib/releases/docs-url.test.ts`: owned-domain and third-party URL tests.
- `src/lib/components/ReleaseCard.svelte`: use the shared localized Docs URL.
- `src/lib/components/ReleaseDetail.svelte`: use the shared localized Docs URL.
- `tests/detail.spec.ts` and `tests/list.spec.ts`: locale/version link regressions.
- `content/releases/auditlog/0.1.0.json`: point the primary docs link at Phoxia Docs.

---

### Task 1: Typed Product and Version Catalog

**Files:**
- Create: `src/lib/content/products.ts`
- Create: `src/lib/content/products.test.ts`

**Interfaces:**
- Produces: `Locale`, `DocumentRevision`, `ProductDocs`, `getProduct()`, `getVersion()`, `listDocuments()`, `getDocument()`, `docsHref()`, `localeHref()` and `parseDocsPath()`.
- Consumes: no new runtime dependencies.

- [ ] **Step 1: Write failing catalog tests**

```ts
import assert from "node:assert/strict";
import test from "node:test";
import { docsHref, getDocument, getProduct, getVersion, localeHref, products } from "./products.ts";

test("publishes the approved immutable product versions", () => {
  assert.deepEqual(getProduct("kit")?.versions.map(({ version }) => version), ["1.0.0", "1.0.1", "1.0.2"]);
  assert.equal(getProduct("kit")?.latestVersion, "1.0.2");
  assert.deepEqual(getProduct("auditlog")?.versions.map(({ version }) => version), ["0.1.0"]);
});

test("every released document has both translations", () => {
  for (const product of products) for (const version of product.versions) {
    for (const document of version.documents.map((id) => product.revisions[id])) {
      assert.ok(document.translations.en.source);
      assert.ok(document.translations["pt-BR"].source);
    }
  }
});

test("builds canonical versioned locale URLs", () => {
  assert.equal(docsHref("kit", "1.0.2", "installation", "en"), "/kit/1.0.2/installation");
  assert.equal(docsHref("kit", "1.0.2", "installation", "pt-BR"), "/pt-BR/kit/1.0.2/installation");
  assert.equal(localeHref("/kit/1.0.2/installation", "pt-BR"), "/pt-BR/kit/1.0.2/installation");
  assert.equal(localeHref("/pt-BR/kit/1.0.2/installation", "en"), "/kit/1.0.2/installation");
});

test("resolves revisions only through the selected release manifest", () => {
  assert.equal(getDocument("kit", "1.0.0", "documentation-governance"), undefined);
  assert.equal(getDocument("kit", "1.0.1", "documentation-governance")?.introduced, "1.0.1");
  assert.equal(getVersion("kit", "99.0.0"), undefined);
});
```

- [ ] **Step 2: Run the new test and verify the missing module failure**

Run: `node --test src/lib/content/products.test.ts`

Expected: FAIL with `Cannot find module './products.ts'`.

- [ ] **Step 3: Implement the catalog types and helpers**

```ts
export const locales = ["en", "pt-BR"] as const;
export type Locale = typeof locales[number];

export interface TranslationSource { title: string; description: string; source: string }
export interface DocumentRevision {
  id: string;
  slug: string;
  group: string;
  introduced: string;
  updated: string;
  kind?: "article" | "quickstart";
  translations: Record<Locale, TranslationSource>;
}
export interface DocsGroup {
  id: string;
  color: string;
  translations: Record<Locale, { label: string; summary: string }>;
}
export interface ProductVersion { version: string; date: string; status: "stable" | "archived"; documents: string[] }
export interface ProductDocs {
  slug: string;
  name: string;
  navName: string;
  latestVersion: string;
  groups: DocsGroup[];
  revisions: Record<string, DocumentRevision>;
  versions: ProductVersion[];
}
export interface DocsPath { locale: Locale; product: string; version: string; article: string }

export const products: ProductDocs[] = [kit, auditlog];
export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const getVersion = (product: string, version: string) => getProduct(product)?.versions.find((item) => item.version === version);
export const listDocuments = (product: string, version: string) => {
  const owner = getProduct(product), release = getVersion(product, version);
  return owner && release ? release.documents.map((id) => owner.revisions[id]) : [];
};
export const getDocument = (product: string, version: string, slug: string) => listDocuments(product, version).find((item) => item.slug === slug);
export const docsHref = (product: string, version: string, article = "", locale: Locale = "en") => `${locale === "pt-BR" ? "/pt-BR" : ""}/${product}/${version}${article ? `/${article}` : ""}`;
export const localeHref = (pathname: string, locale: Locale) => locale === "pt-BR" ? `/pt-BR${pathname.replace(/^\/pt-BR(?=\/|$)/, "")}` : pathname.replace(/^\/pt-BR(?=\/|$)/, "") || "/";
```

Define `kit` with `navName: "Kit"` and versions `1.0.0`, `1.0.1`, `1.0.2`; define `auditlog` with `navName: "Auditlog"` and `0.1.0`. Use these exact new revision slugs:

```text
kit 1.0.1: documentation-governance
kit 1.0.2: package-integrity
auditlog 0.1.0: installation, quick-start, architecture, events-and-macros,
                configuration, persistence-and-batching, failures-and-security,
                api-reference
```

The Kit 1.0.0 manifest also includes `quick-start` as `kind: "quickstart"` beside the 15 existing Markdown articles.

Implement `parseDocsPath(): DocsPath | undefined` by removing an optional `/pt-BR` prefix, then accepting only a known product and exact known version. Return `{ locale, product, version, article }` or `undefined`. Validate at module initialization that every `latestVersion` equals the last published version manifest so an invalid catalog cannot silently redirect aliases to stale content.

- [ ] **Step 4: Run the catalog tests**

Run: `node --test src/lib/content/products.test.ts`

Expected: PASS, 4 tests.

- [ ] **Step 5: Commit the catalog foundation only**

```bash
git add src/lib/content/products.ts src/lib/content/products.test.ts
git commit -m "feat(docs): add versioned product catalog"
```

### Task 2: Rich Safe Markdown and Console Regression

**Files:**
- Modify: `src/lib/content/article.ts`
- Modify: `src/lib/content/article.test.ts`

**Interfaces:**
- Consumes: existing `renderMarkdown(markdown)`.
- Produces: safe callout markup and `.code-header` plus `.copy-code` for every fence.

- [ ] **Step 1: Add failing renderer tests**

```ts
test("renders labeled consoles without inserting a blank source line", () => {
  const result = renderMarkdown("```bash terminal · macOS / Linux\n$ phoxia doctor\n```");
  assert.match(result.html, /class="code-header"/);
  assert.match(result.html, />terminal · macOS \/ Linux</);
  assert.match(result.html, /<pre><code class="language-bash">\$ phoxia doctor/);
  assert.doesNotMatch(result.html, /<code[^>]*>\n/);
});

test("renders approved callouts and keeps their content escaped", () => {
  const result = renderMarkdown("> [!SECURITY]\n> Never upload <script>alert(1)</script>.");
  assert.match(result.html, /class="callout security"/);
  assert.match(result.html, /&lt;script&gt;/);
  assert.doesNotMatch(result.html, /<script>/);
});
```

- [ ] **Step 2: Verify the tests fail for missing rich markup**

Run: `node --test src/lib/content/article.test.ts`

Expected: FAIL on `code-header` and `callout security`.

- [ ] **Step 3: Extend the existing parser without a dependency**

Parse a fence opener with `/^```([^\s]*)\s*(.*)$/`, keep the first token as the escaped language class and use the remaining text as the escaped header label. Default labels are `Terminal` for `bash`, `sh`, `shell` and `powershell`, `Diff` for `diff`, and `Code` otherwise.

Render exactly this structure:

```ts
out.push(`<div class="code-block"><div class="code-header"><span>${escape(label)}</span><button type="button" class="copy-code" data-code="${escape(raw)}" aria-label="Copy code">Copy</button></div><pre><code${language ? ` class="language-${escape(language)}"` : ""}>${escape(raw)}</code></pre></div>`);
```

Recognize contiguous GitHub-style callouts beginning with `> [!NOTE]`, `TIP`, `WARNING`, `COMPATIBILITY`, `MIGRATION`, `SECURITY` or `DANGER`. Map them to lowercase CSS classes and render escaped inline content inside `<aside class="callout kind">`.

- [ ] **Step 4: Run all article tests**

Run: `node --test src/lib/content/article.test.ts`

Expected: PASS, including the existing sanitizer, table and duplicate-heading cases.

- [ ] **Step 5: Commit the renderer change**

```bash
git add src/lib/content/article.ts src/lib/content/article.test.ts
git commit -m "feat(docs): render accessible rich documentation blocks"
```

### Task 3: Immutable English and Portuguese Content Revisions

**Files:**
- Move: `content/en/kit/*.md` to `content/kit/revisions/1.0.0/en/*.md`
- Create: `content/kit/revisions/1.0.0/pt-BR/*.md`
- Create: `content/kit/revisions/1.0.1/{en,pt-BR}/DOCUMENTATION-GOVERNANCE.md`
- Create: `content/kit/revisions/1.0.2/{en,pt-BR}/PACKAGE-INTEGRITY.md`
- Create: `content/auditlog/revisions/0.1.0/{en,pt-BR}/*.md`
- Modify: `src/lib/content/products.ts`
- Modify: `src/lib/content/products.test.ts`
- Modify: `src/lib/content/article.ts`

**Interfaces:**
- Consumes: product catalog types and rich Markdown conventions.
- Produces: `loadArticle(product, version, slug, locale)` and complete local sources.

- [ ] **Step 1: Add failing source and loader tests**

```ts
test("all catalog sources exist and stay inside content", () => {
  for (const product of products) for (const revision of Object.values(product.revisions)) {
    for (const translation of Object.values(revision.translations)) {
      assert.ok(translation.source.startsWith("content/"));
      assert.ok(existsSync(resolve(translation.source)), translation.source);
    }
  }
});

test("loads the selected version and locale", () => {
  const result = loadArticle("auditlog", "0.1.0", "installation", "pt-BR");
  assert.equal(result?.article.translations["pt-BR"].title, "Instalação");
  assert.equal(result?.fallback, false);
  assert.match(result?.html ?? "", /phoxia-auditlog/);
});
```

- [ ] **Step 2: Verify missing revision sources fail**

Run: `npm test`

Expected: FAIL listing `content/kit/revisions/1.0.0/pt-BR/DOCUMENTATION-STANDARD.md`.

- [ ] **Step 3: Move the existing Kit baseline and add reviewed translations**

Keep commands, paths, code, version numbers and heading IDs semantically identical between locales. Translate prose and headings, not API identifiers. Every translation object points at its locale file.

The 1.0.1 document must cover managed documentation triggers, Feature Record, ADR and RFC classification. The 1.0.2 document must cover `npm version`, `npm publish`, manifest regeneration, SHA-256 integrity and maintainer approval, using `../phoxia-kits/devkit/package.json`, `MANIFEST.json` and `CHANGELOG.md` as evidence.

- [ ] **Step 4: Add Auditlog 0.1.0 content from repository evidence**

Use these required headings:

```text
INSTALLATION: Requirements, Dependency, Database table
QUICK-START: Create the pool, Add AuditLayer, Record an explicit event, Verify
ARCHITECTURE: Request path, Background writer, Ownership boundaries
EVENTS-AND-MACROS: audit!, audit_diff!, Auditable
CONFIGURATION: Required fields, Defaults, Skipped paths
PERSISTENCE-AND-BATCHING: Append-oriented records, 100 ms or 50 events, Observability
FAILURES-AND-SECURITY: Fail-open versus fail-closed, Access, Retention, Sensitive metadata
API-REFERENCE: Public exports, Compatibility, docs.rs
```

Do not claim guaranteed persistence: the Feature Record explicitly requires observable failure and an application policy.

- [ ] **Step 5: Switch the loader to product/version revisions**

```ts
export function loadArticle(product: string, version: string, slug: string, locale: Locale): LoadedArticle | undefined {
  const article = getDocument(product, version, slug);
  if (!article) return;
  const translation = article.translations[locale] ?? article.translations.en;
  const rendered = article.kind === "quickstart" ? { html: "", headings: [] } : renderMarkdown(readFileSync(resolve(translation.source), "utf8"));
  return { article, translation, product, version, fallback: !article.translations[locale], ...rendered };
}
```

- [ ] **Step 6: Run content and renderer tests**

Run: `npm test`

Expected: PASS with every English and Portuguese source present.

- [ ] **Step 7: Commit immutable content and loader together**

```bash
git add content src/lib/content/products.ts src/lib/content/products.test.ts src/lib/content/article.ts src/lib/content/article.test.ts
git commit -m "docs: add immutable bilingual product revisions"
```

### Task 4: Canonical Versioned Routes and Context-Preserving Selectors

**Files:**
- Create: `src/params/semver.ts`
- Create: `src/routes/[product]/[version=semver]/+page.server.ts`
- Create: `src/routes/[product]/[version=semver]/+page.svelte`
- Create: `src/routes/[product]/[version=semver]/[...article]/+page.server.ts`
- Create: `src/routes/[product]/[version=semver]/[...article]/+page.svelte`
- Create matching files under `src/routes/pt-BR/[product]/[version=semver]/`
- Modify: existing unversioned Kit route files to redirect
- Create: `src/routes/auditlog/+page.server.ts`
- Create: `src/routes/pt-BR/auditlog/+page.server.ts`
- Modify: `src/lib/components/Header.svelte`
- Modify: `tests/kit-docs.spec.ts`
- Modify: `tests/global-home.spec.ts`

**Interfaces:**
- Consumes: `getProduct`, `getVersion`, `loadArticle`, `docsHref`, `parseDocsPath`.
- Produces: prerendered versioned pages and version/locale selectors that preserve article context.

- [ ] **Step 1: Add failing route and selector browser tests**

```ts
test("unversioned Kit redirects to the latest published version", async ({ page }) => {
  await page.goto("/kit");
  await expect(page).toHaveURL(/\/kit\/1\.0\.2$/);
});

test("left navigation version and header locale controls preserve the current article", async ({ page }) => {
  await page.goto("/kit/1.0.1/installation");
  await page.getByRole("navigation", { name: "Kit documentation" }).getByLabel("Product version").click();
  await expect(page.getByLabel("Product version")).toContainText("Kit v1.0.1");
  await page.getByRole("link", { name: "v1.0.2" }).click();
  await expect(page).toHaveURL(/\/kit\/1\.0\.2\/installation$/);
  await page.getByLabel("Language").click();
  await page.getByRole("link", { name: "Português", exact: true }).click();
  await expect(page).toHaveURL(/\/pt-BR\/kit\/1\.0\.2\/installation$/);
});
```

- [ ] **Step 2: Run the focused E2E test and confirm 404/fixed-version failures**

Run: `npm run build && npx playwright test tests/kit-docs.spec.ts --project=desktop`

Expected: FAIL because `/kit/1.0.1/installation` is not generated and the version control is absent.

- [ ] **Step 3: Add the exact semver matcher**

```ts
export function match(param: string): boolean {
  return /^\d+\.\d+\.\d+$/.test(param);
}
```

Using `[version=semver]` ensures `/kit/installation` reaches the legacy redirect instead of being interpreted as a version.

- [ ] **Step 4: Implement prerender entries and localized loaders**

For home entries, flatten `products.flatMap(product => product.versions.map(version => ({ product: product.slug, version: version.version })))`. For article entries, also flatten the selected manifest's revision slugs. Return localized 404 messages for unknown products, versions and articles.

Branch in each article page only for `data.article.kind === "quickstart"`; render `QuickStart` there and `ArticlePage` otherwise.

- [ ] **Step 5: Implement redirects**

Resolve the product from the catalog and use `redirect(308, docsHref(product.slug, product.latestVersion, params.article ?? "", locale))`. Redirect `/kit`, `/pt-BR/kit`, `/kit/<old-article>` and `/pt-BR/kit/<old-article>` to Kit's current `latestVersion`; redirect the Auditlog roots through the same catalog rule. Unknown products return the localized 404 instead of guessing a version.

- [ ] **Step 6: Keep Header focused on locale and theme**

Keep the existing theme behavior. Replace the language entries with exactly:

```svelte
<a href={localeHref(page.url.pathname, "en")}>English</a>
<a href={localeHref(page.url.pathname, "pt-BR")}>Português</a>
```

Do not place the version selector in `Header.svelte`. Product/version context belongs to `DocsNav.svelte`; Header keeps only identity, the two locale links and the existing theme behavior.

- [ ] **Step 7: Run route, header and build checks**

Run: `npm run check && npm run build && npx playwright test tests/kit-docs.spec.ts tests/global-home.spec.ts --project=desktop`

Expected: PASS.

- [ ] **Step 8: Commit routing and selectors**

```bash
git add src/params src/routes src/lib/components/Header.svelte tests/kit-docs.spec.ts tests/global-home.spec.ts
git commit -m "feat(docs): add canonical versioned routes"
```

### Task 5: Reference-Matched Documentation Home, Navigation and Articles

**Files:**
- Create: `src/lib/components/DocsHome.svelte`
- Modify: `src/lib/components/DocsNav.svelte`
- Modify: `src/lib/components/ArticlePage.svelte`
- Modify: `src/lib/components/TableOfContents.svelte`
- Delete: `src/lib/components/KitHome.svelte`
- Modify: `tests/kit-docs.spec.ts`

**Interfaces:**
- Consumes: grouped catalog data, `LoadedArticle`, `docsHref` and approved reference tokens.
- Produces: grouped desktop navigation, mobile drawers, metadata, previous/next links and rich-block presentation.

- [ ] **Step 1: Add failing visual-structure and console-layout assertions**

```ts
test("documentation uses grouped navigation and article-first mobile flow", async ({ page }, testInfo) => {
  await page.goto("/kit/1.0.2/installation");
  const navigation = page.getByRole("navigation", { name: "Kit documentation" });
  await expect(navigation.getByLabel("Product version")).toContainText("Kit v1.0.2");
  await expect(navigation.getByText("Get started")).toBeVisible();
  if (testInfo.project.name === "mobile") {
    await expect(page.getByRole("heading", { level: 1, name: /Installation|Instalação/ })).toBeInViewport();
    await page.getByLabel("Open documentation navigation").click();
    await expect(page.getByRole("dialog", { name: "Documentation" })).toBeVisible();
  }
});

test("console starts on its first line and Copy stays in the header corner", async ({ page }) => {
  await page.goto("/kit/1.0.2/installation");
  const block = page.locator(".code-block").first();
  const header = block.locator(".code-header");
  const copy = header.getByRole("button", { name: "Copy code" });
  const code = block.locator("pre code");
  expect((await code.textContent())?.startsWith("\n")).toBe(false);
  const headerBox = await header.boundingBox(), copyBox = await copy.boundingBox();
  expect(Math.abs((copyBox!.x + copyBox!.width) - (headerBox!.x + headerBox!.width - 12))).toBeLessThanOrEqual(3);
});
```

- [ ] **Step 2: Verify current structure fails**

Run: `npm run build && npx playwright test tests/kit-docs.spec.ts`

Expected: FAIL on grouped navigation, mobile drawer and `.code-header` geometry.

- [ ] **Step 3: Implement grouped DocsHome and DocsNav**

Render only groups and documents present in the selected version manifest. At the top of the 258-pixel sidebar, render a `Product version` button labeled `${product.navName} v${version}` and its real version links. Preserve the current article when it exists in the target manifest; otherwise link to the target overview. Keep the same selector inside the mobile navigation drawer. Use the approved group colors, sticky viewport scrolling, beginner path and two-column category cards. Do not render inactive catalog links.

At 720 pixels and below, hide the inline navigation and expose a 44-pixel menu button plus modal drawer. Focus the close button when opened, close on Escape and restore focus to the opener.

- [ ] **Step 4: Implement the article shell**

Render product/group/article breadcrumbs, title, description, introduced/updated/version metadata, localized table of contents, related cards and previous/next links from manifest order. Style callouts with the approved violet, green, amber, blue and red surfaces.

Use this console geometry:

```css
.code-block { overflow: hidden; border: 1px solid var(--border-strong); border-radius: 12px; }
.code-header { position: relative; min-height: 42px; padding: 10px 72px 10px 13px; background: var(--surface2); border-bottom: 1px solid var(--border); }
.copy-code { position: absolute; top: 7px; right: 12px; }
.code-block pre { margin: 0; padding: 14px 16px; overflow-x: auto; }
```

- [ ] **Step 5: Run all documentation browser tests**

Run: `npm run check && npm run build && npx playwright test tests/kit-docs.spec.ts`

Expected: PASS on desktop, tablet and mobile.

- [ ] **Step 6: Commit the reference-matched documentation shell**

```bash
git add src/lib/components tests/kit-docs.spec.ts
git commit -m "feat(docs): match approved documentation reading surfaces"
```

### Task 6: Ecosystem Home, Getting Started, Quick Start and RFC Localization

**Files:**
- Create: `src/lib/components/GlobalHome.svelte`
- Create: `src/lib/components/GettingStarted.svelte`
- Modify: `src/routes/+page.svelte`
- Modify: `src/routes/pt-BR/+page.svelte`
- Create: `src/routes/getting-started/+page.svelte`
- Create: `src/routes/pt-BR/getting-started/+page.svelte`
- Modify: `src/lib/components/QuickStart.svelte`
- Modify: `src/lib/components/RfcComingSoon.svelte`
- Modify: `src/lib/build-assets.test.ts`
- Modify: `tests/global-home.spec.ts`
- Modify: `tests/quickstart.spec.ts`
- Modify: `tests/public-boundary.spec.ts`

**Interfaces:**
- Consumes: route locale, the product/version catalog, `buildCommand()` and the installed `@phoxia/lux` assets.
- Produces: complete per-component `translations` objects, exactly four product cards, release-derived activity and localized Getting Started routes.

- [ ] **Step 1: Add failing Portuguese copy tests**

```ts
test("Portuguese global home is the complete localized directory", async ({ page }) => {
  await page.goto("/pt-BR");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Documentação para o ecossistema Phoxia");
  await expect(page.getByRole("link", { name: /Phoxia Kit/ })).toHaveAttribute("href", "/pt-BR/kit/1.0.2");
  await expect(page.getByRole("link", { name: /Phoxia Auditlog/ })).toHaveAttribute("href", "/pt-BR/auditlog/0.1.0");
  await expect(page.locator(".product-title strong")).toHaveText(["Phoxia Kit", "Phoxia Auditlog", "Phoxia Watch", "Phoxia Tools"]);
  await expect(page.getByText("Planejado", { exact: true })).toHaveCount(2);
  await expect(page.getByRole("link", { name: "Introdução à Phoxia" })).toHaveAttribute("href", "/pt-BR/getting-started");
  await expect(page.getByRole("heading", { name: "Atividade recente" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Phoxia Kit v1\.0\.2/ })).toHaveAttribute("href", "/pt-BR/kit/1.0.2");
});

test("Getting Started exposes real ecosystem entry points", async ({ page }) => {
  await page.goto("/getting-started");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Getting started with Phoxia");
  await expect(page.getByRole("link", { name: /Start with Phoxia Kit/ })).toHaveAttribute("href", "/kit/1.0.2");
  await expect(page.getByRole("link", { name: /Explore Phoxia Auditlog/ })).toHaveAttribute("href", "/auditlog/0.1.0");
});

test("Portuguese Quick Start translates controls without translating CLI values", async ({ page }) => {
  await page.goto("/pt-BR/kit/1.0.2/quick-start");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Planeje a configuração do Phoxia DevKit");
  await page.getByRole("button", { name: "Personalizar" }).click();
  await page.getByRole("button", { name: "Somente Codex" }).click();
  await expect(page.locator(".command code")).toHaveText("npx @phoxia/devkit init --targets codex");
  await expect(page.locator("main")).not.toContainText(/phoxia\/starter|--target |--no-backup|npx phoxia-devkit/);
});
```

- [ ] **Step 2: Confirm the existing Portuguese stub and English Quick Start fail**

Run: `npm run build && npx playwright test tests/global-home.spec.ts tests/quickstart.spec.ts tests/public-boundary.spec.ts`

Expected: FAIL on the four-product directory, real activity, Getting Started route and reference-matched Quick Start mode controls.

- [ ] **Step 3: Reuse one component per page with local translation objects**

Render exactly four product cards in this order: Phoxia Kit and Phoxia Auditlog as available links to their localized latest-version routes, then Phoxia Watch and Phoxia Tools as non-link planned cards. Do not render Phoxia ID, Phoxia Archive, Pulse, Identity or Storage. Define the complete UI copy object as:

```ts
const translations = {
  en: {
    eyebrow: "Phoxia ecosystem documentation",
    title: "Documentation for the Phoxia ecosystem",
    lead: "Versioned product guides and shared standards for public Phoxia software.",
    products: "Products", available: "Available", planned: "Planned",
    view: "View documentation →", documentationPending: "Documentation pending",
    shared: "Shared documentation", recent: "Recent activity",
    gettingStarted: "Getting started with Phoxia", changelog: "View all releases"
  },
  "pt-BR": {
    eyebrow: "Documentação do ecossistema Phoxia",
    title: "Documentação para o ecossistema Phoxia",
    lead: "Guias de produto versionados e padrões compartilhados para o software público da Phoxia.",
    products: "Produtos", available: "Disponível", planned: "Planejado",
    view: "Ver documentação →", documentationPending: "Documentação pendente",
    shared: "Documentação compartilhada", recent: "Atividade recente",
    gettingStarted: "Introdução à Phoxia", changelog: "Ver todas as releases"
  }
} as const satisfies Record<Locale, Record<string, string>>;
```

Put every visible product description and shared-document label in the same locale-owned data model. Derive recent activity directly in `GlobalHome.svelte` from `products.flatMap(product => product.versions.map(...))`, sort by `date` then version descending, and show the newest four entries. Each entry links with `docsHref()` to its exact product version; the section also links to `https://changelog.phoxia.org` or `https://changelog.phoxia.org/pt-BR`. Do not fetch data or copy Changelog JSON.

Create `GettingStarted.svelte` with this exact route-level copy:

```ts
const translations = {
  en: {
    eyebrow: "Start here", title: "Getting started with Phoxia",
    lead: "Choose the public Phoxia product that matches what you need to do.",
    kit: "Start with Phoxia Kit", kitBody: "Configure repository-aware workflows for Claude Code and Codex.",
    auditlog: "Explore Phoxia Auditlog", auditlogBody: "Add structured, security-focused audit events to Rust services.",
    releases: "Follow public releases", standards: "Read public RFCs"
  },
  "pt-BR": {
    eyebrow: "Comece aqui", title: "Introdução à Phoxia",
    lead: "Escolha o produto público da Phoxia que corresponde ao que você precisa fazer.",
    kit: "Comece com o Phoxia Kit", kitBody: "Configure fluxos de trabalho conscientes do repositório para Claude Code e Codex.",
    auditlog: "Explore o Phoxia Auditlog", auditlogBody: "Adicione eventos de auditoria estruturados e focados em segurança a serviços Rust.",
    releases: "Acompanhe as releases públicas", standards: "Leia os RFCs públicos"
  }
} as const;
```

Use the existing header and a static-bundled `lux-happy.svg` beside the introduction. Link Kit and Auditlog through `docsHref()`, Changelog through its locale root and RFCs through the locale-preserving local route.

`RfcComingSoon.svelte` uses this complete object:

```ts
const translations = {
  en: { eyebrow: "RFC library", title: "Coming soon", body: "Public RFC documentation will appear here when it is ready for the community.", link: "Explore Kit documentation" },
  "pt-BR": { eyebrow: "Biblioteca de RFCs", title: "Em breve", body: "A documentação pública de RFCs será publicada aqui quando estiver pronta para a comunidade.", link: "Explorar a documentação do Kit" }
} as const;
```

For `QuickStart.svelte`, follow `QuickStart.dc.html` SHA-256 `530a43b747f98789fff8c118b8d48f74a228c9fc8133624e0fbad521c896feb3`: Recommended and Customize controls, ten-step rail, sticky/collapsible summary, warning area, generated command and verification guidance. Recommended uses the current defaults; Customize exposes only the five real `buildCommand()` decisions: targets, profile, mode, vendored skills and dry run. Keep the command prefix exactly `npx @phoxia/devkit init` and never emit the reference-only `phoxia/starter`, singular `--target`, `--no-backup` or `npx phoxia-devkit` values.

Move every visible English string into the `en` side and add the same keys under `pt-BR`. The Portuguese step titles remain `Repositório`, `Destinos de IA`, `Perfil do projeto`, `Modo de alteração`, `Skills vendorizadas`, `Somente prévia`, `Revisar impacto`, `Leia os avisos`, `Copie o comando` and `Execute localmente quando estiver pronto`. Add `Recomendado`, `Personalizar`, `Seu plano de configuração`, `Ocultar` and `Mostrar`; actions remain `Copiar`, `Copiado`, `Selecionado` and `Redefinir plano`. Type the object with one shared `QuickStartCopy` interface and `satisfies Record<Locale, QuickStartCopy>`.

Keep `lux-explaining.svg` in the introduction and switch only among installed Lux SVG expressions for meaningful states. Do not add CSS keyframes, Svelte transitions or another animated asset. The Lux SVGs are the sole motion and already disable it under `prefers-reduced-motion`.

- [ ] **Step 4: Remove the global fake search surface**

Delete `Search coming soon` and its inactive visual field from both locales. Search is excluded until its approved design and behavior arrive. Extend `src/lib/build-assets.test.ts` to assert built HTML contains no `file://`, `cdn.jsdelivr.net` or other Lux network URL and that at least one emitted asset filename starts with `lux-`.

- [ ] **Step 5: Run localized page tests**

Run: `npm run check && npm run build && npx playwright test tests/global-home.spec.ts tests/quickstart.spec.ts tests/public-boundary.spec.ts`

Expected: PASS on all configured viewports.

- [ ] **Step 6: Commit global localization**

```bash
git add src/lib/components/GlobalHome.svelte src/lib/components/GettingStarted.svelte src/lib/components/QuickStart.svelte src/lib/components/RfcComingSoon.svelte src/lib/build-assets.test.ts src/routes tests
git commit -m "feat(docs): localize all public documentation routes"
```

### Task 7: Locale-Preserving Changelog-to-Docs Links

**Working directory:** `../phoxia-changelog`

**Files:**
- Create: `src/lib/releases/docs-url.ts`
- Create: `src/lib/releases/docs-url.test.ts`
- Modify: `src/lib/components/ReleaseCard.svelte`
- Modify: `src/lib/components/ReleaseDetail.svelte`
- Modify: `tests/detail.spec.ts`
- Modify: `tests/list.spec.ts`
- Modify carefully: `content/releases/auditlog/0.1.0.json`
- Modify: `CHANGELOG.md`

**Interfaces:**
- Consumes: canonical English `release.docsUrl` and locale prefix `"" | "/pt-BR"`.
- Produces: `localizedDocsUrl(docsUrl: string, locale: string): string`.

- [ ] **Step 1: Write failing helper and browser tests**

```ts
test("localizes only Phoxia-owned documentation", () => {
  assert.equal(localizedDocsUrl("https://docs.phoxia.org/kit/1.0.2", "/pt-BR"), "https://docs.phoxia.org/pt-BR/kit/1.0.2");
  assert.equal(localizedDocsUrl("https://docs.phoxia.org/kit/1.0.2", ""), "https://docs.phoxia.org/kit/1.0.2");
  assert.equal(localizedDocsUrl("https://docs.rs/phoxia-auditlog", "/pt-BR"), "https://docs.rs/phoxia-auditlog");
});
```

Change the Portuguese detail expectation to `https://docs.phoxia.org/pt-BR/kit/1.0.0`, and add the same assertion for the Portuguese release card.

- [ ] **Step 2: Run tests and confirm current English-only behavior**

Run: `npm test && npm run build && npx playwright test tests/detail.spec.ts tests/list.spec.ts`

Expected: FAIL on the missing helper and Portuguese Docs URLs.

- [ ] **Step 3: Implement the owned-domain helper**

```ts
export function localizedDocsUrl(value: string, locale: string): string {
  const url = new URL(value);
  if (locale === "/pt-BR" && url.hostname === "docs.phoxia.org" && !url.pathname.startsWith("/pt-BR/")) url.pathname = `/pt-BR${url.pathname}`;
  return url.toString();
}
```

Use the helper once in each component and bind both Docs links to the derived value.

- [ ] **Step 4: Update only Auditlog's primary docs URL**

In the existing untracked user file, change:

```json
"docsUrl": "https://docs.phoxia.org/auditlog/0.1.0"
```

Do not reformat or overwrite its translations. Add an Unreleased Changelog entry stating that release Docs links preserve locale and Auditlog now points to the canonical product documentation.

- [ ] **Step 5: Run the Changelog completion gate**

Run: `npm run verify`

Expected: PASS.

- [ ] **Step 6: Commit only reviewed Changelog files**

```bash
git add src/lib/releases/docs-url.ts src/lib/releases/docs-url.test.ts src/lib/components/ReleaseCard.svelte src/lib/components/ReleaseDetail.svelte tests/detail.spec.ts tests/list.spec.ts content/releases/auditlog/0.1.0.json CHANGELOG.md
git commit -m "fix(changelog): preserve locale in documentation links"
```

### Task 8: Visual Evidence, Feature Record and Full Verification

**Files:**
- Create: `design/references/KitArticle.dc.html`
- Create: `design/references/KitDocsHome.dc.html`
- Create: `design/references/QuickStart.dc.html`
- Create: `design/references/support.js`
- Create: `design/screenshots/reference/kit-article-1440x1200.png`
- Create: `design/screenshots/reference/kit-home-1440x1040.png`
- Create: `design/screenshots/reference/quick-start-1440x1400.png`
- Create: `design/screenshots/current/`
- Create: `design/screenshots/diff/`
- Create: `design/VISUAL-CONTRACT.md`
- Create: `scripts/render-visual-diff.mjs`
- Create: `docs/records/FEAT-0002-versioned-localized-documentation.md`
- Modify: `docs/PHOXIA-AUDIT.md`
- Modify: `DESIGN-BACKLOG.md`
- Modify: `CHANGELOG.md`

**Interfaces:**
- Consumes: approved reference hashes and implemented versioned routes.
- Produces: durable reference, identical-viewport current captures, visual difference images and completion documentation.

- [ ] **Step 1: Copy and verify approved references without editing them**

```bash
sha256sum design/references/KitArticle.dc.html design/references/KitDocsHome.dc.html
```

Expected:

```text
a16a8789a275bb98f727cedae53538b1a795d198aeace771c48aeb7a84e8bf5b  design/references/KitArticle.dc.html
108cc51514e9ec0d7b1aee80cd9110f756c9556561220a1b76073f52f3ccb2f5  design/references/KitDocsHome.dc.html
530a43b747f98789fff8c118b8d48f74a228c9fc8133624e0fbad521c896feb3  design/references/QuickStart.dc.html
```

- [ ] **Step 2: Render reference and current screenshots at identical viewports**

Use Playwright at 1440 by 1200 for `KitArticle.dc.html` and `/kit/1.0.2/project-configuration`, 1440 by 1040 for `KitDocsHome.dc.html` and `/kit/1.0.2`, and 1440 by 1400 for `QuickStart.dc.html` and `/kit/1.0.2/quick-start`. Do not use `--full-page`; identical viewport dimensions are required.

- [ ] **Step 3: Generate difference images without adding an image dependency**

`scripts/render-visual-diff.mjs` opens a local HTML document with reference and current images absolutely overlaid. Apply `mix-blend-mode:difference` to the current image and capture the viewport to `design/screenshots/diff/`. Keep search and feedback differences documented as deliberate exclusions rather than adding inactive controls.

- [ ] **Step 4: Record the visual contract and capability**

`design/VISUAL-CONTRACT.md` records all three hashes, fonts, tokens, 258-pixel sidebar, left-side version selector, 820-pixel home content, 760-pixel article content, Quick Start rail and summary, Lux-only motion, breakpoints, controls, drawers, callouts, console geometry and excluded search/feedback regions.

`FEAT-0002` records canonical URLs, product ownership, locale behavior, immutable revisions, Changelog integration, fallback behavior, accessibility, tests and rollback to the previous unversioned routes.

Update `docs/PHOXIA-AUDIT.md` and remove the completed version/language and responsive-reading items from `DESIGN-BACKLOG.md`; leave search and feedback pending. Add an Unreleased Changelog entry for versioned bilingual Docs and Auditlog 0.1.0.

- [ ] **Step 5: Run the complete Docs verification gate in isolation**

Run: `npm run verify`

Expected: all Node tests, Svelte checks, static build, public-boundary validation and Playwright projects PASS. Do not run two build-producing commands concurrently because they share `.svelte-kit`.

- [ ] **Step 6: Inspect the final diff and repository state**

Run: `git diff --check && git status --short`

Expected: no whitespace errors; only the user's pre-existing `package.json` change remains unstaged after the task commits.

- [ ] **Step 7: Commit evidence and completion documentation**

```bash
git add design scripts/render-visual-diff.mjs docs/records/FEAT-0002-versioned-localized-documentation.md docs/PHOXIA-AUDIT.md DESIGN-BACKLOG.md CHANGELOG.md
git commit -m "docs: record versioned documentation completion evidence"
```

### Task 9: Latest Aliases and Derived Changelog Badges

**Files in phoxia-docs:**
- Modify: `src/lib/content/products.ts`
- Modify: `src/lib/content/products.test.ts`
- Create: `src/routes/[product]/latest/+page.server.ts`
- Create: `src/routes/[product]/latest/[...article]/+page.server.ts`
- Create matching files under `src/routes/pt-BR/[product]/latest/`
- Modify: `tests/kit-docs.spec.ts`
- Modify: `docs/records/FEAT-0002-versioned-localized-documentation.md`
- Modify: `CHANGELOG.md`

**Files in phoxia-changelog:**
- Modify: `src/lib/releases/catalog-core.ts`
- Modify: `src/lib/releases/catalog.ts`
- Modify: `src/lib/releases/catalog.test.ts`
- Modify: `src/lib/components/ReleaseCard.svelte`
- Modify: `src/lib/components/ReleaseDetail.svelte`
- Modify: `tests/detail.spec.ts`
- Modify: `tests/list.spec.ts`
- Modify: `CHANGELOG.md`

**Interfaces:**
- Docs produces: `latestVersion` aliases that redirect to exact immutable version URLs.
- Changelog produces: `isLatestRelease(release: Release, items: readonly Release[]): boolean`, derived from the supplied release catalog.

- [ ] **Step 1: Add failing Docs alias tests**

```ts
test("latest aliases resolve to exact canonical versions", async ({ page }) => {
  await page.goto("/kit/latest");
  await expect(page).toHaveURL(/\/kit\/1\.0\.2$/);
  await page.goto("/pt-BR/kit/latest/installation");
  await expect(page).toHaveURL(/\/pt-BR\/kit\/1\.0\.2\/installation$/);
  await page.goto("/auditlog/latest");
  await expect(page).toHaveURL(/\/auditlog\/0\.1\.0$/);
});
```

Extend the catalog test:

```ts
test("latestVersion is always the last published manifest", () => {
  for (const product of products) assert.equal(product.latestVersion, product.versions.at(-1)?.version);
});
```

- [ ] **Step 2: Verify `/latest` is not yet generated**

Run from `phoxia-docs`: `npm run build && npx playwright test tests/kit-docs.spec.ts --project=desktop`

Expected: FAIL because `/kit/latest` does not redirect to `/kit/1.0.2`.

- [ ] **Step 3: Implement literal latest redirect routes**

For both locales, validate the product, read `product.latestVersion`, preserve `params.article`, and call:

```ts
redirect(308, docsHref(product.slug, product.latestVersion, params.article ?? "", locale));
```

Do not render `/latest` as a second copy of the page. The exact version route remains canonical and shareable.

- [ ] **Step 4: Run and commit Docs alias behavior**

Run: `npm run check && npm run build && npx playwright test tests/kit-docs.spec.ts`

Expected: PASS on desktop, tablet and mobile.

Record `/kit`, `/kit/latest` and their localized/article variants as convenience redirects in `FEAT-0002`, and note the new aliases in the Docs Unreleased changelog entry.

```bash
git add src/lib/content/products.ts src/lib/content/products.test.ts src/routes tests/kit-docs.spec.ts docs/records/FEAT-0002-versioned-localized-documentation.md CHANGELOG.md
git commit -m "feat(docs): redirect latest product aliases"
```

- [ ] **Step 5: Add failing Changelog latest tests**

```ts
test("derives the latest release per product", () => {
  assert.equal(isLatestRelease({ ...fixture, product: "kit", version: "1.0.2" }, [
    { ...fixture, product: "kit", version: "1.0.1", date: "2026-07-14" },
    { ...fixture, product: "kit", version: "1.0.2", date: "2026-07-14" }
  ]), true);
});
```

Add browser assertions that the Kit 1.0.2 card and detail show one visible `latest` badge, Kit 1.0.1 does not, and Auditlog 0.1.0 is latest for Auditlog.

- [ ] **Step 6: Implement the derived badge without changing release JSON**

```ts
export function isLatestRelease(release: Release, items: readonly Release[]): boolean {
  const latest = releaseState(items.filter((item) => item.product === release.product)).products[0];
  return latest?.version === release.version;
}
```

Export the helper from `catalog.ts`. In both components, import `releases` and call `isLatestRelease(release, releases)`. Render `<span class="latest">latest</span>` beside the version/title only when it returns true. Give it green text, a green mixed border, compact monospace type and an accessible name of `Latest release`. The visible badge stays `latest` in both locales.

Add an Unreleased Changelog entry explaining that release cards and details now derive the latest release per product from the catalog.

- [ ] **Step 7: Run and commit the Changelog badge**

Run from `phoxia-changelog`: `npm run verify`

Expected: PASS.

```bash
git add src/lib/releases/catalog-core.ts src/lib/releases/catalog.ts src/lib/releases/catalog.test.ts src/lib/components/ReleaseCard.svelte src/lib/components/ReleaseDetail.svelte tests/detail.spec.ts tests/list.spec.ts CHANGELOG.md
git commit -m "feat(changelog): mark each product latest release"
```

- [ ] **Step 8: Run both final verification gates sequentially**

Run from each repository, one at a time:

```bash
cd ../phoxia-docs && npm run verify
cd ../phoxia-changelog && npm run verify
```

Expected: both PASS. Confirm `git status --short` in Docs shows only the user's pre-existing `package.json` change and Changelog has no remaining untracked Auditlog release record.

### Task 10: Localized Static 404 Page

**Files:**
- Create: `src/routes/+error.svelte`
- Modify: `svelte.config.js`
- Modify: `tests/public-boundary.spec.ts`
- Modify: `docs/records/FEAT-0002-versioned-localized-documentation.md`
- Modify: `CHANGELOG.md`

**Interfaces:**
- Consumes: SvelteKit's reactive `page.status` and `page.url.pathname` from `$app/state`.
- Produces: one localized root error surface and the adapter-generated `build/404.html` fallback.

- [ ] **Step 1: Add failing English, Portuguese and build-artifact tests**

```ts
test("unmatched paths use the localized documentation 404", async ({ page }) => {
  await page.goto("/missing-documentation-page");
  await expect(page).toHaveTitle("Phoxia • Page not found");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  await expect(page.getByRole("link", { name: "Back to home" })).toHaveAttribute("href", "/");

  await page.goto("/pt-BR/pagina-de-documentacao-ausente");
  await expect(page).toHaveTitle("Phoxia • Página não encontrada");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada");
  await expect(page.getByRole("link", { name: "Voltar para o início" })).toHaveAttribute("href", "/pt-BR");
});
```

Add the filesystem import and one Playwright test to `tests/public-boundary.spec.ts`:

```ts
import { existsSync } from "node:fs";
import { resolve } from "node:path";

test("static build contains the deployment 404 fallback", () => {
  expect(existsSync(resolve("build/404.html"))).toBe(true);
});
```

- [ ] **Step 2: Confirm the default Vite 404 and missing artifact fail**

Run: `npm run build && npx playwright test tests/public-boundary.spec.ts --project=desktop`

Expected: FAIL because `build/404.html` and the localized headings do not exist.

- [ ] **Step 3: Add the single native SvelteKit error surface**

Create `src/routes/+error.svelte`:

```svelte
<script lang="ts">
  import { page } from "$app/state";

  const translations = {
    en: {
      notFoundTitle: "Page not found",
      notFoundBody: "The page you were looking for does not exist or may have moved.",
      errorTitle: "Something went wrong",
      errorBody: "We could not load this page. Please return home and try again.",
      cta: "Back to home"
    },
    "pt-BR": {
      notFoundTitle: "Página não encontrada",
      notFoundBody: "A página que você procurou não existe ou pode ter sido movida.",
      errorTitle: "Algo deu errado",
      errorBody: "Não foi possível carregar esta página. Volte ao início e tente novamente.",
      cta: "Voltar para o início"
    }
  } as const;

  const locale = $derived(page.url.pathname === "/pt-BR" || page.url.pathname.startsWith("/pt-BR/") ? "pt-BR" : "en");
  const copy = $derived(translations[locale]);
  const title = $derived(page.status === 404 ? copy.notFoundTitle : copy.errorTitle);
  const body = $derived(page.status === 404 ? copy.notFoundBody : copy.errorBody);
  const home = $derived(locale === "pt-BR" ? "/pt-BR" : "/");
</script>

<svelte:head><title>Phoxia • {title}</title></svelte:head>

<main class="error-page">
  <div>
    <p class="status">{page.status}</p>
    <h1>{title}</h1>
    <p class="message">{body}</p>
    <a href={home}>{copy.cta}</a>
  </div>
</main>

<style>
  .error-page{min-height:calc(100svh - 59px);display:grid;place-items:center;padding:48px 24px;text-align:center}
  .error-page>div{max-width:520px}
  .status{margin:0 0 12px;color:var(--amber);font:600 13px "JetBrains Mono",monospace;letter-spacing:.12em}
  h1{margin:0;font-size:clamp(34px,7vw,56px);line-height:1.05;letter-spacing:-.03em}
  .message{margin:18px auto 28px;color:var(--muted);font-size:16px;line-height:1.65}
  a{display:inline-flex;min-height:44px;align-items:center;justify-content:center;padding:0 18px;border:1px solid var(--amber);border-radius:9px;background:var(--amber);color:#080914;font-weight:700;text-decoration:none}
  a:hover{filter:brightness(1.08)}
  a:focus-visible{outline:3px solid color-mix(in srgb,var(--amber) 45%,transparent);outline-offset:3px}
</style>
```

Do not create a separate error component, illustration or animation. The root layout already supplies the header and theme.

- [ ] **Step 4: Generate the deployment fallback with the installed adapter**

Change only the existing adapter call:

```js
adapter({ pages: "build", assets: "build", fallback: "404.html", strict: true })
```

The fallback is for unmatched deployment paths; released documentation pages remain prerendered and covered by the route tests.

- [ ] **Step 5: Record and verify the 404 behavior**

Add the localized copy, locale-aware CTA and static fallback behavior to `FEAT-0002`. Add an Unreleased Docs changelog entry for the new error surface.

Run: `npm run verify`

Expected: all Node tests, Svelte checks, static build validation and Playwright projects PASS; `build/404.html` exists.

- [ ] **Step 6: Commit the isolated 404 change**

```bash
git add src/routes/+error.svelte svelte.config.js tests/public-boundary.spec.ts docs/records/FEAT-0002-versioned-localized-documentation.md CHANGELOG.md
git commit -m "feat(docs): add localized 404 page"
```
