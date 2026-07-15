# Phoxia Docs Visual Evolution Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Evolve `phoxia-docs` with stacked product/version navigation, richer documentation pages, truthful public RFCs, local search and real system states while preserving existing routes, content safety and accessibility.

**Architecture:** Extend the existing SvelteKit static application and its local TypeScript catalogs. Product docs and independently authored public RFCs feed a build-time search index; shared Svelte components render navigation, articles, search and notices without a backend or a new UI framework.

**Tech Stack:** SvelteKit 2, Svelte 5, TypeScript 5, Node test runner, Playwright, static adapter, Lucide, `@phoxia/lux`, local Fontsource packages.

## Global Constraints

- Change only `phoxia-docs`; do not modify `../phoxia-kits/devkit` or `../phoxia-changelog`.
- Never read, transform, copy, count or index content from the private `../rfcs` vault.
- Public RFC source must be independently authored and explicitly committed to this public repository.
- Preserve canonical English routes and `/pt-BR` routes.
- Preserve immutable product versions and dynamic `latest` aliases.
- Keep product and version selectors stacked at the top of the sidebar and mobile drawer.
- Keep static documentation readable without JavaScript.
- Use `Phoxia • Page` titles and avoid em dashes in product copy.
- Do not overwrite approved visual baselines without explicit review.
- Do not add a search service, CMS, analytics service, syntax highlighter or UI framework.

---

## File Map

### Existing files modified

- `package.json`, `package-lock.json`: local font packages and unchanged verification scripts.
- `src/app.css`: local font imports and shared shell/state tokens.
- `src/lib/content/products.ts`: product and version destination helpers plus optional public relationships.
- `src/lib/content/products.test.ts`: navigation helper coverage.
- `src/lib/content/article.ts`: article metadata and safe content-block variants.
- `src/lib/content/article.test.ts`: parser, reading time and relationship coverage.
- `src/lib/components/Header.svelte`: global search trigger; no product/version control.
- `src/lib/components/DocsNav.svelte`: stacked product and version selectors.
- `src/lib/components/DocsDrawer.svelte`: mobile context and search action.
- `src/lib/components/CodeBlock.svelte`: clipboard behavior for richer terminal blocks.
- `src/lib/components/ArticlePage.svelte`: metadata, provenance, notices, relationships and feedback.
- `src/lib/components/GlobalHome.svelte`: real search trigger and truthful product/activity directory.
- `src/lib/components/DocsHome.svelte`: grouped sections and data-driven beginner path.
- `src/lib/components/QuickStart.svelte`: Recommended/Customize presentation and shared impact terminology.
- `src/lib/i18n/translations.ts`: new English and Portuguese UI labels.
- `src/routes/+layout.svelte`: shared search dialog mount.
- `src/routes/rfcs/+page.svelte`: public RFC index.
- `src/routes/pt-BR/rfcs/+page.svelte`: localized public RFC index.
- `src/routes/+error.svelte`: shared localized not-found presentation.
- `tests/global-home.spec.ts`, `tests/kit-docs.spec.ts`, `tests/quickstart.spec.ts`, `tests/public-boundary.spec.ts`, `tests/not-found.spec.ts`: focused regression coverage.
- `design/VISUAL-CONTRACT.md`, `DESIGN-BACKLOG.md`: implementation evidence and remaining visual work.

### New files

- `src/lib/components/SearchDialog.svelte`: one accessible command-palette dialog.
- `src/lib/components/DocumentNotice.svelte`: archived, fallback, stale and source notices.
- `src/lib/components/ArticleFooter.svelte`: relationships and truthful link-based feedback.
- `src/lib/content/rfcs.ts`: public RFC schema, catalog validation and lookup.
- `src/lib/content/rfcs.test.ts`: public catalog and boundary tests.
- `content/rfcs/fixtures/public-contract.md`: harmless public-only catalog validator fixture, never indexed as a production RFC.
- `src/lib/content/search.ts`: local searchable document projection and ranking.
- `src/lib/content/search.test.ts`: deterministic search tests.
- `src/routes/rfcs/[rfc]/+page.server.ts`, `src/routes/rfcs/[rfc]/+page.svelte`: English public RFC article.
- `src/routes/pt-BR/rfcs/[rfc]/+page.server.ts`, `src/routes/pt-BR/rfcs/[rfc]/+page.svelte`: Portuguese public RFC article and English fallback.
- `content/rfcs/README.md`: public publication boundary and source format.
- `docs/records/FEAT-0003-public-docs-discovery-and-rfcs.md`: durable record for the new search and public RFC capability.

No production RFC article is added until its exact public source is separately approved and committed.

---

### Task 1: Local Fonts and Shared Visual Foundation

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `src/app.css`
- Modify: `tests/global-home.spec.ts`

**Interfaces:**
- Consumes: existing CSS variables and theme data attribute.
- Produces: locally served Geist, Inter and JetBrains Mono fonts with unchanged token names.

- [ ] **Step 1: Add the failing offline-font check**

Add to `tests/global-home.spec.ts`:

```ts
test("serves typography without remote font requests", async ({ page }) => {
  const remoteFonts: string[] = [];
  page.on("request", (request) => {
    if (/fonts\.googleapis|fonts\.gstatic/.test(request.url())) remoteFonts.push(request.url());
  });
  await page.goto("/");
  expect(remoteFonts).toEqual([]);
  await expect(page.locator("body")).toHaveCSS("font-family", /Geist/);
});
```

- [ ] **Step 2: Run the focused test and verify failure**

Run: `npx playwright test tests/global-home.spec.ts -g "serves typography"`

Expected: FAIL because `src/app.css` requests Google Fonts.

- [ ] **Step 3: Install the already-standardized Phoxia font packages**

Run:

```bash
npm install @fontsource-variable/geist@^5.2.9 @fontsource/inter@~5.2.5 @fontsource/jetbrains-mono@~5.2.5
```

Replace the remote `@import url(...)` in `src/app.css` with:

```css
@import "@fontsource-variable/geist";
@import "@fontsource/inter/400.css";
@import "@fontsource/inter/500.css";
@import "@fontsource/jetbrains-mono/400.css";
@import "@fontsource/jetbrains-mono/600.css";
```

Keep the current token names. Add only shared tokens used by later tasks:

```css
--success: #28c840;
--danger: #ff5f57;
--info: #3b82f6;
--sidebar-width: 258px;
```

Define theme-adjusted values for `--success`, `--danger` and `--info` in light mode.

- [ ] **Step 4: Verify fonts and the existing shell**

Run: `npx playwright test tests/global-home.spec.ts`

Expected: all tests in the file PASS with no Google font request.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json src/app.css tests/global-home.spec.ts
git commit -m "style(docs): serve the visual foundation locally"
```

---

### Task 2: Stacked Product and Version Selectors

**Files:**
- Modify: `src/lib/content/products.ts`
- Modify: `src/lib/content/products.test.ts`
- Modify: `src/lib/components/DocsNav.svelte`
- Modify: `src/lib/components/DocsDrawer.svelte`
- Modify: `tests/kit-docs.spec.ts`

**Interfaces:**
- Produces: `productHref(targetProduct: string, locale: Locale): string`.
- Produces: `versionHref(product: string, targetVersion: string, active: string, locale: Locale): string`.
- Consumes: `products`, `getProduct`, `getDocument`, `docsHref`.

- [ ] **Step 1: Write failing destination-helper tests**

Add to `src/lib/content/products.test.ts`:

```ts
import { productHref, versionHref } from "./products.ts";

test("product selection opens the target stable home", () => {
  assert.equal(productHref("auditlog", "pt-BR"), "/pt-BR/auditlog/0.1.0");
});

test("version selection preserves only an article present in the target", () => {
  assert.equal(versionHref("kit", "1.0.1", "installation", "en"), "/kit/1.0.1/installation");
  assert.equal(versionHref("kit", "1.0.1", "command-reference", "en"), "/kit/1.0.1");
});
```

- [ ] **Step 2: Verify the helper tests fail**

Run: `node --test src/lib/content/products.test.ts`

Expected: FAIL because `productHref` and `versionHref` are not exported.

- [ ] **Step 3: Implement the two routing helpers**

Add to `src/lib/content/products.ts`:

```ts
export function productHref(targetProduct: string, locale: Locale): string {
  const product = getProduct(targetProduct);
  if (!product) return locale === "pt-BR" ? "/pt-BR" : "/";
  return docsHref(product.slug, product.latestVersion, "", locale);
}

export function versionHref(product: string, targetVersion: string, active: string, locale: Locale): string {
  return docsHref(product, targetVersion, active && getDocument(product, targetVersion, active) ? active : "", locale);
}
```

- [ ] **Step 4: Add the failing sidebar interaction test**

Add to `tests/kit-docs.spec.ts`:

```ts
test("sidebar stacks product before version and preserves valid article paths", async ({ page }) => {
  await page.goto("/kit/1.0.2/installation");
  const nav = page.getByRole("navigation", { name: "Kit documentation" });
  const selectors = nav.locator(".context-selectors details");
  await expect(selectors).toHaveCount(2);
  await expect(selectors.nth(0)).toContainText("Kit");
  await expect(selectors.nth(1)).toContainText("v1.0.2");
  await expect(nav.getByRole("link", { name: "Auditlog" })).toHaveAttribute("href", "/auditlog/0.1.0");
  await expect(nav.getByRole("link", { name: "v1.0.1" })).toHaveAttribute("href", "/kit/1.0.1/installation");
});
```

- [ ] **Step 5: Replace the single version picker with stacked selectors**

In `DocsNav.svelte`, import `products`, `productHref` and `versionHref`. Render:

```svelte
<div class="context-selectors">
  <details class="context-picker product-picker">
    <summary aria-label={locale === "pt-BR" ? "Produto" : "Product"}>
      <i></i><span>{product.navName}</span><b aria-hidden="true">⌄</b>
    </summary>
    <div class="context-menu">
      {#each products as target}
        <a href={productHref(target.slug, locale)} aria-current={target.slug === product.slug ? "page" : undefined}>{target.navName}</a>
      {/each}
    </div>
  </details>
  <details class="context-picker version-picker">
    <summary aria-label={locale === "pt-BR" ? "Versão do produto" : "Product version"}>
      <span>v{version}</span><b aria-hidden="true">⌄</b>
    </summary>
    <div class="context-menu">
      {#each [...product.versions].reverse() as release}
        <a href={versionHref(product.slug, release.version, active, locale)} aria-current={release.version === version ? "page" : undefined}>
          v{release.version}{#if release.version === product.latestVersion}<small>latest</small>{/if}
        </a>
      {/each}
    </div>
  </details>
</div>
```

Use one shared picker/menu style. Keep both controls full-width and vertically stacked.

- [ ] **Step 6: Keep the same order inside the drawer**

Continue rendering `DocsNav` inside `DocsDrawer.svelte`; change the drawer opener label only to `{product.navName} · v{version}`. Do not duplicate selectors in the drawer header.

- [ ] **Step 7: Verify unit and browser behavior**

Run:

```bash
npm test
npx playwright test tests/kit-docs.spec.ts
```

Expected: all unit and Kit Docs browser tests PASS.

- [ ] **Step 8: Commit**

```bash
git add src/lib/content/products.ts src/lib/content/products.test.ts src/lib/components/DocsNav.svelte src/lib/components/DocsDrawer.svelte tests/kit-docs.spec.ts
git commit -m "feat(docs): stack product and version navigation"
```

---

### Task 3: Rich Terminal and Safe Content Variants

**Files:**
- Modify: `src/lib/content/article.ts`
- Modify: `src/lib/content/article.test.ts`
- Modify: `src/lib/components/ArticlePage.svelte`
- Modify: `src/lib/components/CodeBlock.svelte`
- Modify: `tests/kit-docs.spec.ts`

**Interfaces:**
- Extends `renderMarkdown(markdown)` output with `data-kind` on code blocks.
- Keeps `.code-block`, `.code-header`, `.copy-code` and `data-code` for existing clipboard behavior.

- [ ] **Step 1: Write failing parser tests for terminal kinds**

Add to `src/lib/content/article.test.ts`:

```ts
test("classifies terminal, output, diff and file fences without changing source", () => {
  const terminal = renderMarkdown("```bash terminal\n$ phxdk doctor\n```");
  const output = renderMarkdown("```text output\nReady\n```");
  const diff = renderMarkdown("```diff changes\n+added\n```");
  const file = renderMarkdown("```yaml .phoxia/project.yaml\nname: demo\n```");
  assert.match(terminal.html, /data-kind="terminal"/);
  assert.match(output.html, /data-kind="output"/);
  assert.match(diff.html, /data-kind="diff"/);
  assert.match(file.html, /data-kind="file"/);
  assert.match(file.html, /data-code="name: demo"/);
});
```

- [ ] **Step 2: Verify failure**

Run: `node --test src/lib/content/article.test.ts`

Expected: FAIL because code blocks have no `data-kind`.

- [ ] **Step 3: Add the minimal fence classifier**

Inside the fence branch in `renderMarkdown`, derive:

```ts
const kind = ["bash", "sh", "shell", "powershell"].includes(language)
  ? "terminal"
  : suppliedLabel.toLowerCase() === "output"
    ? "output"
    : language === "diff"
      ? "diff"
      : suppliedLabel.includes(".")
        ? "file"
        : "code";
```

Emit `data-kind="${kind}"` on `.code-block`. Preserve escaping and the exact raw source.

- [ ] **Step 4: Refine existing article styles**

In `ArticlePage.svelte`:

- keep copy fixed in the header
- add terminal dots only for `data-kind="terminal"`
- style output success/warning/error through explicit classes already present in source
- keep `pre` as the only horizontally scrollable element
- add an accessible header label through the existing text span

Do not add syntax highlighting.

- [ ] **Step 5: Verify parser, clipboard and code geometry**

Run:

```bash
npm test
npx playwright test tests/kit-docs.spec.ts -g "clipboard|code starts"
```

Expected: all selected tests PASS.

- [ ] **Step 6: Commit**

```bash
git add src/lib/content/article.ts src/lib/content/article.test.ts src/lib/components/ArticlePage.svelte src/lib/components/CodeBlock.svelte tests/kit-docs.spec.ts
git commit -m "feat(docs): enrich safe terminal presentation"
```

---

### Task 4: Article Metadata, Provenance, Notices and Footer

**Files:**
- Create: `src/lib/components/DocumentNotice.svelte`
- Create: `src/lib/components/ArticleFooter.svelte`
- Modify: `src/lib/content/products.ts`
- Modify: `src/lib/content/article.ts`
- Modify: `src/lib/content/article.test.ts`
- Modify: `src/lib/components/ArticlePage.svelte`
- Modify: `src/lib/i18n/translations.ts`
- Modify: `tests/kit-docs.spec.ts`

**Interfaces:**
- Extends `LoadedArticle` with `readMinutes: number`, `sourceUrl: string`, `archived: boolean`.
- Extends `DocumentRevision` with optional `relatedDocs?: string[]`, `relatedRfcs?: string[]`, `relatedReleases?: string[]`.
- `DocumentNotice` consumes `kind`, `locale`, optional `href`.
- `ArticleFooter` consumes the loaded article and only renders present public relationships.

- [ ] **Step 1: Write failing metadata tests**

Add to `src/lib/content/article.test.ts`:

```ts
test("loaded articles expose stable provenance and reading time", () => {
  const result = loadArticle("kit", "1.0.2", "installation", "en")!;
  assert.ok(result.readMinutes >= 1);
  assert.equal(result.archived, false);
  assert.equal(result.sourceUrl, "https://github.com/phoxia/phoxia-docs/blob/main/content/kit/revisions/1.0.0/en/INSTALLATION.md");
  assert.equal(loadArticle("kit", "1.0.0", "installation", "en")!.archived, true);
});
```

- [ ] **Step 2: Verify failure**

Run: `node --test src/lib/content/article.test.ts`

Expected: FAIL because metadata fields do not exist.

- [ ] **Step 3: Compute metadata while loading the existing source**

Import `getVersion` from `products.ts`. Read Markdown once, then compute:

```ts
const markdown = readFileSync(resolve(translation.source), "utf8");
const words = markdown.trim().split(/\s+/).filter(Boolean).length;
const release = getVersion(product, version)!;
const sourceUrl = `https://github.com/phoxia/phoxia-docs/blob/main/${translation.source}`;
```

Return `readMinutes: Math.max(1, Math.ceil(words / 220))`, `sourceUrl`, and `archived: release.status === "archived"`.

- [ ] **Step 4: Create the shared notice and footer components**

`DocumentNotice.svelte` renders one semantic `<aside role="status">` for `archived`, `fallback`, `stale` or `source` with localized text and an optional link.

`ArticleFooter.svelte` renders:

```svelte
<footer class="article-footer">
  <section aria-labelledby="related-title">
    <h2 id="related-title">{locale === "pt-BR" ? "Relacionado" : "Related"}</h2>
    <!-- render only supplied public relationships -->
  </section>
  <nav aria-label={locale === "pt-BR" ? "Feedback da página" : "Page feedback"}>
    <a href={issueHref}>{locale === "pt-BR" ? "Reportar problema" : "Report issue"}</a>
    <a href={sourceUrl}>{locale === "pt-BR" ? "Ver fonte" : "View source"}</a>
    <button type="button" onclick={copyPermanentLink}>{locale === "pt-BR" ? "Copiar link permanente" : "Copy permanent link"}</button>
  </nav>
</footer>
```

The issue URL pre-fills only public page URL, product, version and locale. It does not claim that feedback was stored.

- [ ] **Step 5: Integrate metadata and notices into the article**

Render below the lead:

```svelte
<dl class="article-meta">
  <div><dt>{locale === "pt-BR" ? "Versão" : "Version"}</dt><dd>v{data.version}</dd></div>
  <div><dt>{locale === "pt-BR" ? "Atualizado" : "Updated"}</dt><dd>{data.article.updated}</dd></div>
  <div><dt>{locale === "pt-BR" ? "Leitura" : "Reading"}</dt><dd>{data.readMinutes} min</dd></div>
</dl>
```

Render archived and fallback notices before the article and `ArticleFooter` before previous/next navigation.

- [ ] **Step 6: Add the browser assertion**

Add to `tests/kit-docs.spec.ts`:

```ts
test("articles expose provenance, public source and truthful feedback links", async ({ page }) => {
  await page.goto("/kit/1.0.2/installation");
  await expect(page.locator(".article-meta")).toContainText("v1.0.2");
  await expect(page.getByRole("link", { name: "View source" })).toHaveAttribute("href", /github\.com\/phoxia\/phoxia-docs/);
  await expect(page.getByRole("link", { name: "Report issue" })).toHaveAttribute("href", /github\.com\/phoxia\/phoxia-docs\/issues\/new/);
});
```

- [ ] **Step 7: Verify and commit**

Run:

```bash
npm test
npx playwright test tests/kit-docs.spec.ts
```

Expected: all tests PASS.

```bash
git add src/lib/components/DocumentNotice.svelte src/lib/components/ArticleFooter.svelte src/lib/content/products.ts src/lib/content/article.ts src/lib/content/article.test.ts src/lib/components/ArticlePage.svelte src/lib/i18n/translations.ts tests/kit-docs.spec.ts
git commit -m "feat(docs): add article provenance and feedback"
```

---

### Task 5: Refine Global and Product Documentation Homes

**Files:**
- Modify: `src/lib/components/GlobalHome.svelte`
- Modify: `src/lib/components/DocsHome.svelte`
- Modify: `src/lib/content/products.ts`
- Modify: `src/lib/i18n/translations.ts`
- Modify: `tests/global-home.spec.ts`
- Modify: `tests/kit-docs.spec.ts`

**Interfaces:**
- Consumes: existing `products`, versions, groups and document revisions.
- Produces: search trigger with `data-search-open`, grouped product sections and data-driven activity.

- [ ] **Step 1: Add failing home hierarchy tests**

Add assertions:

```ts
test("global home opens real search and lists only catalog products", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Search all documentation" })).toBeVisible();
  await expect(page.locator(".product:not(.planned)")).toHaveCount(2);
});
```

```ts
test("product home groups published documents and keeps a real beginner path", async ({ page }) => {
  await page.goto("/kit/1.0.2");
  await expect(page.locator(".path li")).toHaveCount(4);
  await expect(page.locator(".section-summary")).toHaveCount(6);
  await expect(page.locator("a[href='#']")).toHaveCount(0);
});
```

- [ ] **Step 2: Verify failure**

Run: `npx playwright test tests/global-home.spec.ts tests/kit-docs.spec.ts -g "global home opens|product home groups"`

Expected: FAIL because search is inert and product documents are rendered as a flat grid.

- [ ] **Step 3: Make global search a button and keep product truth local**

Replace the inert `.search` span with:

```svelte
<button class="search" type="button" data-search-open aria-label={copy.search}>{copy.search}<kbd>⌘K</kbd></button>
```

Build available cards directly from `products`. Preserve only the two planned cards already approved by FEAT-0002, Phoxia Watch and Phoxia Tools. Do not add mock products from the new references. Derive activity from actual product versions.

- [ ] **Step 4: Group product-home documents by existing catalog groups**

Keep the beginner path derived from the current `start` group. Replace the flat `.browse` loop with one `.section-summary` per non-empty group, showing the localized group label, summary and first useful document links.

- [ ] **Step 5: Verify and commit**

Run:

```bash
npx playwright test tests/global-home.spec.ts tests/kit-docs.spec.ts
npm run check
```

Expected: tests and Svelte checks PASS.

```bash
git add src/lib/components/GlobalHome.svelte src/lib/components/DocsHome.svelte src/lib/content/products.ts src/lib/i18n/translations.ts tests/global-home.spec.ts tests/kit-docs.spec.ts
git commit -m "feat(docs): refine documentation discovery homes"
```

---

### Task 6: Quick Start Presentation Refinement

**Files:**
- Modify: `src/lib/components/QuickStart.svelte`
- Modify: `src/lib/i18n/translations.ts`
- Modify: `tests/quickstart.spec.ts`

**Interfaces:**
- Consumes unchanged `QuickStartOptions` and `buildCommand`.
- Produces only presentation state `experience: "recommended" | "customize"`.

- [ ] **Step 1: Add the failing mode and impact test**

Add to `tests/quickstart.spec.ts`:

```ts
test("recommended and customize share one truthful command plan", async ({ page }) => {
  await page.goto("/kit/1.0.2/quick-start");
  await expect(page.getByRole("button", { name: "Recommended" })).toHaveAttribute("aria-pressed", "true");
  const impact = page.locator(".impact-review");
  for (const label of ["Create", "Update", "Preserve", "Remove", "Backup"]) {
    await expect(impact).toContainText(label);
  }
  await page.getByRole("button", { name: "Customize" }).click();
  await page.getByRole("button", { name: "Codex only" }).click();
  await expect(page.locator(".command code")).toContainText("--targets codex");
});
```

- [ ] **Step 2: Verify failure**

Run: `npx playwright test tests/quickstart.spec.ts -g "recommended and customize"`

Expected: FAIL because the experience tabs and impact review do not exist.

- [ ] **Step 3: Add presentation-only experience state**

In `QuickStart.svelte`:

```ts
let experience = $state<"recommended" | "customize">("recommended");
function setExperience(value: "recommended" | "customize") {
  experience = value;
  if (value === "recommended") reset();
}
```

Recommended shows the existing defaults as read-only summaries. Customize exposes the existing supported choice buttons. Both use the same `options` and `command` values.

- [ ] **Step 4: Add the impact review without inventing file behavior**

Render the five required labels. Values come only from existing translated, reviewed content; when a category has no confirmed affected file, render `None` or `Nenhum`, not an example path.

- [ ] **Step 5: Verify the whole Quick Start contract**

Run:

```bash
npm test
npx playwright test tests/quickstart.spec.ts
```

Expected: command-builder unit tests and all Quick Start browser tests PASS.

- [ ] **Step 6: Commit**

```bash
git add src/lib/components/QuickStart.svelte src/lib/i18n/translations.ts tests/quickstart.spec.ts
git commit -m "feat(docs): clarify the Quick Start decision flow"
```

---

### Task 7: Independent Public RFC Catalog

**Files:**
- Create: `src/lib/content/rfcs.ts`
- Create: `src/lib/content/rfcs.test.ts`
- Create: `content/rfcs/README.md`
- Create: `content/rfcs/fixtures/public-contract.md`
- Modify: `scripts/validate-public-boundary.mjs`
- Modify: `tests/public-boundary.spec.ts`

**Interfaces:**
- Produces `PublicRfc`, `PublicRfcTranslation`, `publicRfcs`, `getPublicRfc(slug)`, `validatePublicRfcs(entries)`.
- The initial production `publicRfcs` array is empty until public content approval.

- [ ] **Step 1: Write failing validator tests with local fixtures**

Create `src/lib/content/rfcs.test.ts`:

```ts
import assert from "node:assert/strict";
import test from "node:test";
import { validatePublicRfcs, type PublicRfc } from "./rfcs.ts";

const publicEntry: PublicRfc = {
  number: "RFC 001",
  slug: "001-public-contract",
  status: "Accepted",
  products: ["kit"],
  topics: ["governance"],
  created: "2026-07-15",
  updated: "2026-07-15",
  implementation: "Not started",
  translations: {
    en: { title: "Public contract", abstract: "An independently authored public contract.", source: "content/rfcs/fixtures/public-contract.md" }
  },
  related: []
};

test("accepts an independently authored public catalog entry", () => {
  assert.deepEqual(validatePublicRfcs([publicEntry]), [publicEntry]);
});

test("rejects duplicate numbers and unknown public relationships", () => {
  assert.throws(() => validatePublicRfcs([publicEntry, { ...publicEntry, slug: "duplicate" }]), /duplicate RFC number/);
  assert.throws(() => validatePublicRfcs([{ ...publicEntry, related: ["999-private"] }]), /unknown public RFC/);
});

test("rejects a catalog entry whose public source is missing", () => {
  const missing = { ...publicEntry, translations: { en: { ...publicEntry.translations.en, source: "content/rfcs/missing.md" } } };
  assert.throws(() => validatePublicRfcs([missing]), /missing public RFC source/);
});
```

- [ ] **Step 2: Verify failure**

Run: `node --test src/lib/content/rfcs.test.ts`

Expected: FAIL because the RFC module does not exist.

- [ ] **Step 3: Implement the smallest public-only catalog**

Create `content/rfcs/fixtures/public-contract.md` with a short harmless heading and paragraph used only by the unit test. Create types with only the fields used above plus optional decision date, public authors and translation freshness. Implement duplicate-number, duplicate-slug and known-relationship validation with `Set`, and verify every source starts with `content/rfcs/` and exists with `existsSync(resolve(source))`.

Export:

```ts
export const publicRfcs: PublicRfc[] = validatePublicRfcs([]);
export const getPublicRfc = (slug: string) => publicRfcs.find((rfc) => rfc.slug === slug);
```

Do not scan directories outside this repository.

- [ ] **Step 4: Document the publication boundary**

`content/rfcs/README.md` must state:

- sources are independently authored for public publication
- maintainer approval is required before adding an entry
- the private vault is never a source or build input
- English is canonical and pt-BR is independently reviewed
- unpublished numbers and relationships are omitted cleanly

- [ ] **Step 5: Strengthen the public-boundary validator**

Add explicit forbidden path/text checks for `../rfcs`, `Vault-only`, `private RFC` and local filesystem paths in built RFC/search artifacts. Keep existing public validation behavior.

- [ ] **Step 6: Verify and commit**

Run:

```bash
npm test
npm run build
npm run validate:public
```

Expected: tests, build and public validation PASS with an empty public RFC catalog.

```bash
git add src/lib/content/rfcs.ts src/lib/content/rfcs.test.ts content/rfcs/README.md content/rfcs/fixtures/public-contract.md scripts/validate-public-boundary.mjs tests/public-boundary.spec.ts
git commit -m "feat(docs): define the public RFC boundary"
```

---

### Task 8: Public RFC Index and Article Routes

**Files:**
- Modify: `src/routes/rfcs/+page.svelte`
- Modify: `src/routes/pt-BR/rfcs/+page.svelte`
- Create: `src/routes/rfcs/[rfc]/+page.server.ts`
- Create: `src/routes/rfcs/[rfc]/+page.svelte`
- Create: `src/routes/pt-BR/rfcs/[rfc]/+page.server.ts`
- Create: `src/routes/pt-BR/rfcs/[rfc]/+page.svelte`
- Modify: `src/lib/content/article.ts`
- Modify: `tests/public-boundary.spec.ts`

**Interfaces:**
- Consumes `publicRfcs`, `getPublicRfc` and the existing safe Markdown renderer.
- Produces prerender entries only for public catalog slugs.

- [ ] **Step 1: Replace placeholder expectations with public empty-state tests**

Add to `tests/public-boundary.spec.ts`:

```ts
test("public RFC index uses the Docs shell and truthful empty state", async ({ page }) => {
  await page.goto("/rfcs");
  await expect(page).toHaveTitle("Phoxia • RFCs");
  await expect(page.getByRole("heading", { name: "Requests for Comments" })).toBeVisible();
  await expect(page.getByText("No public RFCs have been published yet.")).toBeVisible();
  await expect(page.locator("body")).not.toContainText(/private|vault/i);
});
```

- [ ] **Step 2: Verify failure**

Run: `npx playwright test tests/public-boundary.spec.ts`

Expected: FAIL because the current route renders “Coming soon”.

- [ ] **Step 3: Implement the RFC index**

Render the global Docs shell, title, explanation, search trigger, filter controls and either the dense public list or the approved empty state. Filters operate on `publicRfcs` in memory and never display zero-value private implications.

- [ ] **Step 4: Implement public article route loading**

English server load:

```ts
import { error } from "@sveltejs/kit";
import { getPublicRfc, publicRfcs } from "$lib/content/rfcs";

export const entries = () => publicRfcs.map(({ slug: rfc }) => ({ rfc }));
export function load({ params }) {
  return { rfc: getPublicRfc(params.rfc) ?? error(404, "Public RFC not found"), locale: "en" as const };
}
```

The Portuguese loader selects pt-BR when present and otherwise returns the English translation with `fallback: true`.

- [ ] **Step 5: Render RFC articles through shared article primitives**

Use the shared title, metadata, table-of-contents, safe Markdown, notice and footer styles. Render curated-edition notice only when the public catalog entry explicitly marks it. Render related RFCs only through validated public slugs.

- [ ] **Step 6: Verify empty production and fixture-level rendering**

Run:

```bash
npm test
npm run check
npm run build
npx playwright test tests/public-boundary.spec.ts
```

Expected: all commands PASS; production index shows the public empty state until content approval.

- [ ] **Step 7: Commit**

```bash
git add src/routes/rfcs src/routes/pt-BR/rfcs src/lib/content/article.ts tests/public-boundary.spec.ts
git commit -m "feat(docs): add the public RFC experience"
```

---

### Task 9: Build-Time Public Search and Command Palette

**Files:**
- Create: `src/lib/content/search.ts`
- Create: `src/lib/content/search.test.ts`
- Create: `src/lib/components/SearchDialog.svelte`
- Modify: `src/lib/components/Header.svelte`
- Modify: `src/lib/components/DocsDrawer.svelte`
- Modify: `src/lib/components/GlobalHome.svelte`
- Modify: `src/routes/+layout.svelte`
- Modify: `src/lib/i18n/translations.ts`
- Modify: `tests/global-home.spec.ts`
- Modify: `tests/public-boundary.spec.ts`

**Interfaces:**
- Produces `SearchEntry`, `searchEntries`, `searchPublic(query, scope, locale)`.
- `SearchDialog` opens from any `[data-search-open]` element.
- Search has no persistence or network calls.

- [ ] **Step 1: Write deterministic failing search tests**

Create `src/lib/content/search.test.ts`:

```ts
import assert from "node:assert/strict";
import test from "node:test";
import { searchPublic } from "./search.ts";

test("finds current public product documentation", () => {
  const results = searchPublic("project configuration", "all", "en");
  assert.equal(results[0]?.href, "/kit/1.0.2/project-configuration");
  assert.equal(results[0]?.type, "docs");
});

test("returns no private or uncommitted RFC metadata", () => {
  assert.deepEqual(searchPublic("Vault-only", "rfcs", "en"), []);
});
```

- [ ] **Step 2: Verify failure**

Run: `node --test src/lib/content/search.test.ts`

Expected: FAIL because the search module does not exist.

- [ ] **Step 3: Project catalogs into one static search array**

Build entries from `products` and `publicRfcs`. Normalize query/title/description with lowercase and Unicode normalization. Rank exact title, title prefix, title inclusion, then description inclusion. Use array filtering and sorting; the catalog is too small to justify a search dependency.

- [ ] **Step 4: Implement one accessible dialog**

`SearchDialog.svelte` uses native `<dialog>` and provides:

- input autofocus
- All, current product, RFCs, CLI and API scopes
- arrow-key active result navigation
- Enter navigation
- Escape close
- focus restoration
- initial beginner suggestions from existing docs
- localized no-results state
- result title, product, type, version, locale, breadcrumb and excerpt

Register one document-level `keydown` listener for `Meta+K` and `Control+K` and one delegated click listener for `[data-search-open]`; remove both on destroy.

- [ ] **Step 5: Mount once and connect existing triggers**

Mount `SearchDialog` once in `src/routes/+layout.svelte`. Add `data-search-open` to Header, GlobalHome and DocsDrawer triggers. Do not duplicate dialog state in each component.

- [ ] **Step 6: Add browser keyboard coverage**

Add to `tests/global-home.spec.ts`:

```ts
test("search opens from keyboard and navigates public results", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Search documentation" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("searchbox").fill("project configuration");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/kit\/1\.0\.2\/project-configuration$/);
});
```

- [ ] **Step 7: Verify search and public boundary**

Run:

```bash
npm test
npx playwright test tests/global-home.spec.ts tests/public-boundary.spec.ts
npm run validate:public
```

Expected: unit, browser and boundary checks PASS.

- [ ] **Step 8: Commit**

```bash
git add src/lib/content/search.ts src/lib/content/search.test.ts src/lib/components/SearchDialog.svelte src/lib/components/Header.svelte src/lib/components/DocsDrawer.svelte src/lib/components/GlobalHome.svelte src/routes/+layout.svelte src/lib/i18n/translations.ts tests/global-home.spec.ts tests/public-boundary.spec.ts
git commit -m "feat(docs): add local public documentation search"
```

---

### Task 10: Real System States and Localized Error Handling

**Files:**
- Modify: `src/lib/components/DocumentNotice.svelte`
- Modify: `src/routes/+error.svelte`
- Modify: `src/lib/components/SearchDialog.svelte`
- Modify: `tests/not-found.spec.ts`
- Modify: `tests/kit-docs.spec.ts`
- Modify: `tests/public-boundary.spec.ts`

**Interfaces:**
- Reuses `DocumentNotice` and current error route.
- Adds no speculative remote state.

- [ ] **Step 1: Add failing real-state browser checks**

Add:

```ts
test("archived product versions expose a stable-version action", async ({ page }) => {
  await page.goto("/kit/1.0.0/installation");
  const notice = page.getByRole("status");
  await expect(notice).toContainText("archived");
  await expect(notice.getByRole("link", { name: /v1.0.2/ })).toHaveAttribute("href", "/kit/1.0.2/installation");
});
```

Extend `tests/not-found.spec.ts` to assert search and home actions on 404. Extend search tests to assert no-results text.

- [ ] **Step 2: Verify failure**

Run: `npx playwright test tests/not-found.spec.ts tests/kit-docs.spec.ts tests/public-boundary.spec.ts -g "archived|404|no results"`

Expected: at least archived-version assertion FAILS.

- [ ] **Step 3: Render only reachable states**

Implement:

- archived version notice with path-preserving stable link
- translation fallback notice using existing `fallback`
- no-results state in SearchDialog and RFC index
- clipboard unavailable through existing selection fallback
- localized 404 with search and home links
- invalid deep links through the same 404 contract
- JavaScript-disabled header notice in `src/app.html` only if static search controls would otherwise appear actionable

Do not implement skeleton, offline cache, stale cache or feed-failure components.

- [ ] **Step 4: Verify and commit**

Run:

```bash
npx playwright test tests/not-found.spec.ts tests/kit-docs.spec.ts tests/public-boundary.spec.ts
npm run check
```

Expected: all selected tests and checks PASS.

```bash
git add src/lib/components/DocumentNotice.svelte src/routes/+error.svelte src/lib/components/SearchDialog.svelte tests/not-found.spec.ts tests/kit-docs.spec.ts tests/public-boundary.spec.ts
git commit -m "feat(docs): cover reachable documentation states"
```

---

### Task 11: Responsive, Accessibility, Visual and Documentation Closure

**Files:**
- Modify: `tests/global-home.spec.ts`
- Modify: `tests/kit-docs.spec.ts`
- Modify: `tests/quickstart.spec.ts`
- Modify: `tests/public-boundary.spec.ts`
- Modify: `design/VISUAL-CONTRACT.md`
- Modify: `DESIGN-BACKLOG.md`
- Create: `docs/records/FEAT-0003-public-docs-discovery-and-rfcs.md`
- Create after approval: new files under `design/screenshots/`

**Interfaces:**
- Consumes the completed public UI.
- Produces verified viewport captures and updated implementation evidence.

- [ ] **Step 1: Add cross-viewport contract checks**

Use Playwright projects or `page.setViewportSize` for 1440×900, 1024×768, 768×1024, 390×844 and 320×720. Assert:

- desktop sidebar width is 258 px
- right table of contents collapses before the sidebar
- below 720 px the drawer trigger is visible and desktop sidebar hidden
- product and version selectors are both present inside the drawer
- SearchDialog fits viewport without horizontal overflow
- code and terminal overflow stays inside `pre`
- Quick Start summary is not sticky on mobile
- every interactive control is at least 44 px on mobile
- reduced motion disables nonessential Lux, terminal and step animations while leaving every state visible

- [ ] **Step 2: Run the complete verification pipeline**

Run:

```bash
npm run verify
```

Expected: unit tests, Svelte checks, static build, public-boundary validation and all Playwright tests PASS with zero failures.

- [ ] **Step 3: Capture review images without replacing baselines**

Run the production build through local Vite preview and capture these surfaces at approved viewports into a temporary review directory:

- global home
- Kit home
- Kit article
- Quick Start
- RFC index
- search open
- mobile drawer open
- archived version notice
- localized 404

Compare against the recorded reference hashes and current screenshots. Do not write into `design/screenshots/` until the maintainer approves the captures.

- [ ] **Step 4: Add only approved screenshots**

After explicit visual approval, copy the approved captures into `design/screenshots/` with descriptive names and record viewport, source commit and reference hash in `design/VISUAL-CONTRACT.md`.

- [ ] **Step 5: Close documentation records**

Update:

- `design/VISUAL-CONTRACT.md` with selectors, RFC/search boundary, captures and interactions
- `DESIGN-BACKLOG.md` by removing only delivered search/state items and retaining deferred federated search and remote states
- the new Feature Record `docs/records/FEAT-0003-public-docs-discovery-and-rfcs.md` with objective, public contract, RFC boundary, search behavior, accessibility and verification evidence

Do not change a public version manifest in this task.

- [ ] **Step 6: Re-run full verification after evidence updates**

Run: `npm run verify`

Expected: the full pipeline PASS again after documentation and approved screenshot changes.

- [ ] **Step 7: Commit**

```bash
git add tests design/VISUAL-CONTRACT.md DESIGN-BACKLOG.md docs/records/FEAT-0003-public-docs-discovery-and-rfcs.md design/screenshots
git commit -m "docs: record the evolved Docs visual contract"
```

---

## Execution Boundaries

- Tasks 1 through 6 improve existing Docs behavior and can ship before RFC/search work.
- Tasks 7 and 8 deliver a safe public RFC framework with an honest empty state. Public RFC content is a separate maintainer-approved content change.
- Task 9 depends on Task 7 so search can share the public-only RFC projection.
- Task 10 implements only states reachable from current static behavior.
- Task 11 requires explicit human approval before changing visual baselines.
- Specialized documentation screens use the shared article and content variants from Tasks 3 and 4. New section, migration, troubleshooting and error routes are not scaffolded until reviewed public content exists.

The shortest safe delivery is Tasks 1 through 6 first, followed by Tasks 7 through 10, then the approval-gated visual closure in Task 11.
