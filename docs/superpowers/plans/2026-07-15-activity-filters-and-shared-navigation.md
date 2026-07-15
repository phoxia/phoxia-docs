# Activity Filters and Shared Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add local search and release/RFC filtering to Activity, simplify the RFC controls and give every Shared Documentation destination a consistent route back to Docs.

**Architecture:** Keep all filtering inside the existing Svelte pages using native inputs and derived state. `ActivityIndex.svelte` projects the existing product manifests and approved public RFC catalog into one local view model; no shared filter component, URL state or new dependency is introduced.

**Tech Stack:** Svelte 5 runes, TypeScript, native HTML search/select controls, Playwright, existing static catalogs.

## Global Constraints

- Keep the ecosystem home limited to the four newest releases.
- Activity types are exactly `all`, `release` and `rfc`.
- Public RFC data comes only from `src/lib/content/rfcs.ts`; do not inspect or infer private RFC material.
- English Shared Documentation pages return to `/`; Brazilian Portuguese pages return to `/pt-BR`.
- RFC article pages retain their existing `All RFCs` navigation.
- Do not add dependencies, URL query state, persistence, analytics or a shared filter abstraction.
- Use `Phoxia • Page` titles and avoid em dashes in product copy.
- Do not change approved screenshot baselines or push to origin.

---

### Task 1: Searchable and typed Activity index

**Files:**
- Modify: `src/lib/components/ActivityIndex.svelte`
- Modify: `tests/global-home.spec.ts`

**Interfaces:**
- Consumes: `products`, `docsHref`, `publicRfcs`, `Locale`.
- Produces: a localized Activity view with `query: string`, `kind: "all" | "release" | "rfc"` and derived filtered items.

- [ ] **Step 1: Write the failing browser test**

Append to `tests/global-home.spec.ts`:

```ts
test("activity supports local search and release or RFC filtering", async ({ page }) => {
  await page.goto("/activity");
  const search = page.getByRole("searchbox", { name: "Search activity" });
  const type = page.getByRole("combobox", { name: "Type" });
  await expect(type.locator("option")).toHaveText(["All activity", "Releases", "RFCs"]);
  await search.fill("Auditlog");
  await expect(page.locator(".activity-list .activity-item")).toHaveCount(1);
  await expect(page.locator(".activity-item .type-badge")).toHaveText("release");
  await search.fill("");
  await type.selectOption("rfc");
  await expect(page.locator(".activity-list .activity-item")).toHaveCount(0);
  await expect(page.getByText("No activity matches these filters.")).toBeVisible();
});

test("activity type is a right-aligned badge", async ({ page }) => {
  await page.goto("/activity");
  const item = page.locator(".activity-item").first();
  const title = await item.locator("strong").boundingBox();
  const badge = await item.locator(".type-badge").boundingBox();
  expect(badge!.x).toBeGreaterThan(title!.x);
});
```

- [ ] **Step 2: Run the tests to verify RED**

Run:

```bash
npm run build >/tmp/phoxia-docs-activity-red-build.log 2>&1
npx playwright test tests/global-home.spec.ts --project=desktop --grep "activity supports|right-aligned badge"
```

Expected: FAIL because Activity has no labeled local controls or `.type-badge`.

- [ ] **Step 3: Implement the smallest local projection and controls**

In `ActivityIndex.svelte`, import the approved RFC catalog and replace the release-only derived list with:

```ts
import { publicRfcs } from "$lib/content/rfcs";

type ActivityKind = "release" | "rfc";
let query = $state("");
let kind = $state<"all" | ActivityKind>("all");
const activity = $derived([
  ...products.flatMap((product) => product.versions.map((release) => ({
    kind: "release" as const,
    date: release.date,
    href: docsHref(product.slug, release.version, "", locale),
    title: `${product.navName} v${release.version}`,
    description: release.version === product.latestVersion
      ? (pt ? "Versão estável atual" : "Current stable release")
      : (pt ? "Documentação arquivada" : "Archived documentation")
  }))),
  ...publicRfcs.map((rfc) => {
    const translation = rfc.translations[locale] ?? rfc.translations.en;
    return { kind: "rfc" as const, date: rfc.updated, href: `${pt ? "/pt-BR" : ""}/rfcs/${rfc.slug}`, title: `${rfc.number} · ${translation.title}`, description: translation.abstract };
  })
].sort((a, b) => b.date.localeCompare(a.date) || b.title.localeCompare(a.title)));
const filtered = $derived(activity.filter((item) =>
  (kind === "all" || item.kind === kind) &&
  `${item.kind} ${item.title} ${item.description} ${item.date}`.toLowerCase().includes(query.trim().toLowerCase())
));
```

Render native controls before the list:

```svelte
<div class="controls">
  <label><span>{pt ? "Buscar atividade" : "Search activity"}</span><input type="search" bind:value={query} placeholder={pt ? "Buscar no histórico" : "Search history"} /></label>
  <label><span>{pt ? "Tipo" : "Type"}</span><select bind:value={kind}><option value="all">{pt ? "Toda atividade" : "All activity"}</option><option value="release">Releases</option><option value="rfc">RFCs</option></select></label>
</div>
```

Replace each activity row with the projected fields and a right-edge badge:

```svelte
{#if filtered.length}
  <div class="activity-list">{#each filtered as item}<a class="activity-item" href={item.href}><div><strong>{item.title}</strong><p>{item.description}</p></div><span class="type-badge">{item.kind}</span><time datetime={item.date}>{item.date}</time></a>{/each}</div>
{:else}
  <section class="empty"><strong>{pt ? "Nenhuma atividade corresponde a estes filtros." : "No activity matches these filters."}</strong></section>
{/if}
```

Use the existing RFC control geometry and the current card tokens:

```css
.controls{display:grid;grid-template-columns:1fr 190px;gap:10px;align-items:end;margin:34px 0 24px}
.controls label{display:grid;gap:6px}.controls label>span{color:var(--muted);font:10px "JetBrains Mono",monospace}
.controls input,.controls select{box-sizing:border-box;min-height:44px;padding:10px 12px;border:1px solid var(--border);border-radius:9px;background:var(--surface);color:var(--text)}
.activity-list{display:grid;gap:10px}
.activity-item{display:grid;grid-template-columns:1fr auto;gap:6px 14px;padding:17px;color:var(--text);text-decoration:none;border:1px solid var(--border);border-radius:11px;background:var(--surface)}
.activity-item:hover{border-color:var(--border-strong)}.activity-item div{min-width:0}.activity-item strong{display:block}.activity-item p{margin:6px 0 0;color:var(--muted);font-size:13px}
.type-badge{align-self:start;color:var(--amber);font:10px "JetBrains Mono",monospace;border:1px solid color-mix(in srgb,var(--amber) 35%,var(--border));border-radius:999px;padding:3px 7px}
.activity-item time{grid-column:1/3;color:var(--muted);font:10px "JetBrains Mono",monospace}.empty{padding:32px;border:1px dashed var(--border-strong);border-radius:14px;background:var(--surface);text-align:center}
@media(max-width:700px){.controls{grid-template-columns:1fr}}
```

- [ ] **Step 4: Build and verify GREEN in both locales**

Run:

```bash
npm run build >/tmp/phoxia-docs-activity-green-build.log 2>&1
npx playwright test tests/global-home.spec.ts --grep "recent activity|activity supports|right-aligned badge"
```

Expected: PASS in desktop, tablet and mobile projects.

- [ ] **Step 5: Commit**

```bash
git add src/lib/components/ActivityIndex.svelte tests/global-home.spec.ts
git commit -m "feat(docs): filter public activity"
```

---

### Task 2: Shared return navigation and simplified RFC controls

**Files:**
- Modify: `src/lib/components/GettingStarted.svelte`
- Modify: `src/lib/components/SharedGuide.svelte`
- Modify: `src/routes/rfcs/+page.svelte`
- Modify: `src/routes/pt-BR/rfcs/+page.svelte`
- Modify: `tests/global-home.spec.ts`
- Modify: `tests/public-boundary.spec.ts`

**Interfaces:**
- Consumes: existing locale prefixes and RFC local query/status state.
- Produces: localized `Back to Docs` links and two-column RFC controls.

- [ ] **Step 1: Write failing navigation and RFC-control tests**

Extend `tests/global-home.spec.ts`:

```ts
test("every Shared Documentation destination returns to localized Docs", async ({ page }) => {
  for (const [path, href, name] of [
    ["/getting-started", "/", "Back to Docs"],
    ["/rfcs", "/", "Back to Docs"],
    ["/contributing", "/", "Back to Docs"],
    ["/support", "/", "Back to Docs"],
    ["/pt-BR/getting-started", "/pt-BR", "Voltar para a documentação"],
    ["/pt-BR/rfcs", "/pt-BR", "Voltar para a documentação"],
    ["/pt-BR/contributing", "/pt-BR", "Voltar para a documentação"],
    ["/pt-BR/support", "/pt-BR", "Voltar para a documentação"]
  ] as const) {
    await page.goto(path);
    await expect(page.getByRole("link", { name })).toHaveAttribute("href", href);
  }
});
```

Extend `tests/public-boundary.spec.ts`:

```ts
test("RFC index keeps only its local search and status controls", async ({ page }) => {
  await page.goto("/rfcs");
  await expect(page.getByRole("searchbox", { name: "Filter RFCs" })).toBeVisible();
  await expect(page.getByRole("combobox", { name: "Status" })).toBeVisible();
  await expect(page.locator("main [data-search-open]")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Search all documentation" })).toHaveCount(0);
});
```

- [ ] **Step 2: Run the tests to verify RED**

Run:

```bash
npm run build >/tmp/phoxia-docs-shared-red-build.log 2>&1
npx playwright test tests/global-home.spec.ts tests/public-boundary.spec.ts --project=desktop --grep "Shared Documentation|keeps only"
```

Expected: FAIL because three shared page components lack the back link and RFCs still expose the global-search button.

- [ ] **Step 3: Add the localized back links without a new component**

Place this before the eyebrow in `GettingStarted.svelte`:

```svelte
<a class="back" href={prefix || "/"}>← {locale === "pt-BR" ? "Voltar para a documentação" : "Back to Docs"}</a>
```

Place the equivalent before the eyebrow in `SharedGuide.svelte`:

```svelte
<a class="back" href={pt ? "/pt-BR" : "/"}>← {pt ? "Voltar para a documentação" : "Back to Docs"}</a>
```

Add the same direct localized links to the English and Portuguese RFC index pages. In each affected component, use the existing Activity back-link rules:

```css
.back{display:inline-flex;align-items:center;min-height:44px;color:var(--muted);text-decoration:none;font-size:13px}
.eyebrow{margin-top:24px}
```

- [ ] **Step 4: Remove the redundant RFC action and shrink the grid**

In both RFC index routes, delete only:

```svelte
<button type="button" data-search-open>Search all documentation</button>
```

and its Portuguese equivalent. Change the wide layout from:

```css
grid-template-columns:1fr 190px auto
```

to:

```css
grid-template-columns:1fr 190px
```

Remove `.controls button` from the shared input/select style selector and delete the now-unused `.controls button{cursor:pointer}` rule.

- [ ] **Step 5: Build and verify GREEN**

Run:

```bash
npm run build >/tmp/phoxia-docs-shared-green-build.log 2>&1
npx playwright test tests/global-home.spec.ts tests/public-boundary.spec.ts
```

Expected: all selected browser tests PASS with only intentional viewport skips.

- [ ] **Step 6: Commit**

```bash
git add src/lib/components/GettingStarted.svelte src/lib/components/SharedGuide.svelte src/routes/rfcs/+page.svelte src/routes/pt-BR/rfcs/+page.svelte tests/global-home.spec.ts tests/public-boundary.spec.ts
git commit -m "feat(docs): unify shared navigation"
```

---

### Task 3: Public record and completion verification

**Files:**
- Modify: `CHANGELOG.md`
- Modify: `docs/records/FEAT-0003-public-docs-discovery-and-rfcs.md`
- Modify: `design/VISUAL-CONTRACT.md`
- Test: complete repository suite

**Interfaces:**
- Consumes: verified Activity and Shared Documentation behavior.
- Produces: durable public behavior record and final verification evidence.

- [ ] **Step 1: Record the public behavior change**

Add under `CHANGELOG.md` → `Unreleased`:

```markdown
- Added local release and RFC filters to Activity and consistent return navigation across Shared Documentation pages.
```

Append to FEAT-0003:

```markdown
## Activity filtering amendment

The complete localized Activity index combines released product versions and approved public RFC catalog entries. Native local search and type filters cover All, Releases and RFCs without persistence, analytics or URL state. The ecosystem home remains a four-release summary.

Shared Documentation destinations expose a localized route back to Docs. The RFC index retains only its local text and status filters; global documentation search remains available from the centered header.
```

Add the same interaction and responsive rules to `design/VISUAL-CONTRACT.md`, explicitly recording right-aligned textual type badges and stacked controls at 700 px.

- [ ] **Step 2: Run the full verification chain**

Run:

```bash
npm run verify >/tmp/phoxia-docs-activity-verify.log 2>&1
git diff --check
```

Expected:

- unit tests PASS;
- `svelte-check` reports zero errors and warnings;
- static build succeeds;
- public-boundary validation succeeds;
- Playwright passes with only intentional viewport skips;
- `git diff --check` emits no output.

- [ ] **Step 3: Capture review evidence without replacing baselines**

Capture `/activity`, `/pt-BR/activity`, `/rfcs`, `/getting-started`, `/contributing` and `/support` at 1440 × 900 and 320 × 720 from the local production preview. Store files in `/tmp/phoxia-docs-activity-review-2026-07-15/`, inspect them and record SHA-256 hashes in `design/VISUAL-CONTRACT.md`. Do not copy them into `design/screenshots/`.

- [ ] **Step 4: Commit durable evidence**

```bash
git add CHANGELOG.md docs/records/FEAT-0003-public-docs-discovery-and-rfcs.md design/VISUAL-CONTRACT.md
git commit -m "docs: record public activity filters"
```

- [ ] **Step 5: Final state audit**

Run:

```bash
git status --short
git log --oneline -5
```

Expected: only the user-owned `Phoxia DevKit landing page/` remains untracked; no push, release, deployment, RFC publication or change to the separate changelog repository occurred.
