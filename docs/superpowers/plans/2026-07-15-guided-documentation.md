# Guided Documentation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make Phoxia Docs easy to scan and follow by centering search, completing shared navigation, clarifying Skills, Workflows and Governance, and linking orientation pages to exact Reference sections.

**Architecture:** Extend the existing static SvelteKit application, constrained Markdown renderer and versioned local content catalog. Reuse `lucide-svelte`, current route patterns and existing Reference pages; do not add a content framework, backend, analytics or dependency.

**Tech Stack:** Svelte 5.56, SvelteKit 2.69, TypeScript 5.8, native HTML/CSS, Node test runner and Playwright 1.61.

## Global Constraints

- Scope is `phoxia-docs` only. Do not modify Phoxia DevKit, `phoxia-changelog` or the private RFC vault.
- Preserve every existing product, version, locale and article URL.
- Do not draft, number, publish or infer private RFCs.
- English remains canonical and Brazilian Portuguese receives equivalent structure and behavior.
- Use `Phoxia • Page` for page titles and avoid em dashes in product copy.
- Reuse `lucide-svelte` and `@phoxia/lux`; add no dependency.
- Keep the Markdown renderer constrained. Permit only HTTPS, root-relative and same-page fragment links.
- Keep 44 px interactive targets where the existing accessibility contract requires them.
- Do not update approved screenshot baselines without explicit maintainer approval.
- Do not tag, publish, deploy or push.

---

## File Structure

- `src/lib/content/article.ts`: safe Markdown link recognition.
- `src/lib/content/products.ts`: latest-only guided article revisions while archived manifests keep their original sources.
- `src/lib/components/Header.svelte`: centered desktop search and compact mobile search.
- `src/lib/components/GlobalHome.svelte`: product badges, shared documentation directory and progressive recent activity.
- `src/lib/components/ActivityIndex.svelte`: complete localized release-documentation history.
- `src/lib/components/GettingStarted.svelte`: Lucide product and principle icons.
- `src/lib/components/SharedGuide.svelte`: one localized shell for Contributing and Support.
- `src/lib/components/QuickStart.svelte`: same-origin return link with a versioned fallback.
- `src/lib/i18n/translations.ts`: localized interface labels.
- `src/routes/{contributing,support}/+page.svelte` and localized counterparts: public shared-documentation routes.
- `src/routes/activity/+page.svelte` and its localized counterpart: full Recent Activity index.
- `content/kit/revisions/1.0.2/{en,pt-BR}/*.md`: guided latest Kit content.
- `tests/*.spec.ts` and `src/lib/content/*.test.ts`: regression coverage.
- `docs/records/FEAT-0003-public-docs-discovery-and-rfcs.md`: append-only capability update.
- `design/VISUAL-CONTRACT.md`: final visual and accessibility contract.
- `CHANGELOG.md`: required Unreleased entry for the public 1.0.2 document-manifest revision.

---

### Task 1: Safe Internal Documentation Links

**Files:**
- Modify: `src/lib/content/article.ts:21-25`
- Modify: `src/lib/content/article.test.ts:20-25`

**Interfaces:**
- Consumes: Markdown links already processed by `inline(value)`.
- Produces: rendered anchors for `https://`, `/root-relative` and `#fragment`; unsafe schemes remain plain text.

- [ ] **Step 1: Add failing link-boundary tests**

Append to `src/lib/content/article.test.ts`:

```ts
test("renders public web, root-relative and fragment links", () => {
  const result = renderMarkdown("[Web](https://phoxia.org) [Docs](/kit/1.0.2/skills-reference#phoxia-dev) [Section](#core-skills)");
  assert.match(result.html, /href="https:\/\/phoxia\.org" rel="noreferrer"/);
  assert.match(result.html, /href="\/kit\/1\.0\.2\/skills-reference#phoxia-dev"/);
  assert.match(result.html, /href="#core-skills"/);
});

test("rejects protocol-relative and executable links", () => {
  const result = renderMarkdown("[Remote](//example.com) [Run](javascript:alert(1)) [Data](data:text/html,bad)");
  assert.doesNotMatch(result.html, /href=/);
});
```

- [ ] **Step 2: Run the focused test and observe the missing internal anchors**

Run: `node --test src/lib/content/article.test.ts`

Expected: FAIL because root-relative and fragment links are not anchors.

- [ ] **Step 3: Extend the existing inline-link rule**

Replace the HTTPS-only `.replace(...)` in `inline` with:

```ts
.replace(
  /\[([^\]]+)\]\(((?:https?:\/\/[^\s)]+|\/(?!\/)[^\s)]*|#[a-zA-Z0-9_-]+))\)/g,
  (_, label: string, href: string) => `<a href="${href}"${href.startsWith("http") ? ' rel="noreferrer"' : ""}>${label}</a>`
);
```

Keep `escape(value)` before the replacements so source text and attribute delimiters remain escaped.

- [ ] **Step 4: Run the renderer tests**

Run: `node --test src/lib/content/article.test.ts`

Expected: all article tests PASS, including unsafe-link cases.

- [ ] **Step 5: Commit**

```bash
git add src/lib/content/article.ts src/lib/content/article.test.ts
git commit -m "feat(docs): allow safe internal article links"
```

---

### Task 2: Centered Search and Balanced Ecosystem Home

**Files:**
- Modify: `src/lib/components/Header.svelte:58-102`
- Modify: `src/lib/components/GlobalHome.svelte:1-29`
- Modify: `src/lib/i18n/translations.ts:10-59`
- Modify: `tests/global-home.spec.ts:11-44`

**Interfaces:**
- Consumes: existing `data-search-open`, `products`, `docsHref`, translations and Lucide icons.
- Produces: one primary header search, centered product badges, four real shared links, four recent entries and a complete activity index.

- [ ] **Step 1: Write the home and header behavior tests**

Update the first home contract test to assert:

```ts
const search = page.getByRole("button", { name: "Search in Phoxia Docs" });
await expect(search).toHaveAttribute("data-search-open", "");
await expect(page.locator("main [data-search-open]")).toHaveCount(0);
await expect(page.getByRole("link", { name: /Contributing/ })).toHaveAttribute("href", "/contributing");
await expect(page.getByRole("link", { name: /Support and troubleshooting/ })).toHaveAttribute("href", "/support");
await expect(page.getByRole("link", { name: /Public RFCs/ })).toHaveAttribute("href", "/rfcs");
await expect(page.locator(".activity > .activity-item")).toHaveCount(4);
await expect(page.getByRole("link", { name: "Show all" })).toHaveAttribute("href", "/activity");
```

Add:

```ts
test("desktop search is centered and product badges center their labels", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const box = await page.getByRole("button", { name: "Search in Phoxia Docs" }).boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(440);
  expect(Math.abs(box!.x + box!.width / 2 - 720)).toBeLessThanOrEqual(2);
  for (const badge of await page.locator(".product-title span").all()) {
    await expect(badge).toHaveCSS("display", "inline-flex");
    await expect(badge).toHaveCSS("align-items", "center");
  }
});

test("recent activity links to a complete localized activity index", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Show all" }).click();
  await expect(page).toHaveURL(/\/activity$/);
  await expect(page.locator(".activity-list .activity-item")).toHaveCount(4);
});
```

Replace old `Search all documentation` header assertions with `Search in Phoxia Docs`. Keep `SearchDialog`'s accessible name unchanged.

- [ ] **Step 2: Run the home tests and confirm the old layout fails**

Run: `npx playwright test tests/global-home.spec.ts --project=desktop`

Expected: FAIL for centered search, real shared links, badge alignment and disclosure.

- [ ] **Step 3: Move search between brand and utilities**

In `Header.svelte`, move `.search-trigger` out of `<nav>` so `.bar` contains brand, search and nav. Use:

```svelte
<button class="search-trigger" aria-label={isPtBR ? "Buscar na documentação Phoxia" : "Search in Phoxia Docs"} data-search-open>
  <Search size={16} aria-hidden="true" />
  <span>{isPtBR ? "Buscar na documentação Phoxia" : "Search in Phoxia Docs"}</span>
  <kbd>⌘K</kbd>
</button>
```

Change the layout rules to:

```css
.bar{display:grid;grid-template-columns:minmax(0,1fr) minmax(440px,520px) minmax(0,1fr);align-items:center;gap:18px;padding:10px clamp(20px,4vw,44px)}
.search-trigger{width:100%;min-height:40px;justify-content:flex-start;padding:8px 12px}
.search-trigger kbd{margin-left:auto;font:9px "JetBrains Mono",monospace;color:var(--muted)}
nav{justify-self:end}
@media(max-width:900px){.bar{grid-template-columns:minmax(0,1fr) minmax(260px,380px) auto}.domain,.github{display:none}}
@media(max-width:700px){.bar{display:flex;padding-inline:20px}.brand{margin-right:auto}.search-trigger{width:44px;min-height:44px;justify-content:center;padding:0}.search-trigger span,.search-trigger kbd{display:none}}
```

- [ ] **Step 4: Complete the home directory using existing data**

In `GlobalHome.svelte`:

- import `BookOpen`, `FileText`, `GitPullRequest` and `LifeBuoy` from `lucide-svelte/icons/*`;
- remove the hero search button and its helper text;
- render four shared links with icon, title and short description;
- render `activity.slice(0, 4)` on the home;
- link `Show all` to `/activity` or `/pt-BR/activity`;
- render the complete sorted catalog in `ActivityIndex.svelte` using the same directory hierarchy as the RFC index;
- use `aria-hidden="true"` on decorative icons.

Use these destinations:

```ts
const shared = [
  { href: `${prefix}/getting-started`, title: copy.gettingStarted, body: copy.gettingStartedHelp, icon: BookOpen },
  { href: `${prefix}/rfcs`, title: copy.rfcs, body: copy.rfcsHelp, icon: FileText },
  { href: `${prefix}/contributing`, title: copy.contributing, body: copy.contributingHelp, icon: GitPullRequest },
  { href: `${prefix}/support`, title: copy.support, body: copy.supportHelp, icon: LifeBuoy }
];
```

Add localized `*Help`, `showAll` and `hide` strings to `translations.ts`. Style shared cards with equal `min-height`, and fix badges with:

```css
.product-title span{display:inline-flex;align-items:center;justify-content:center;min-height:22px;line-height:1;padding:0 8px}
```

Do not add client state, pagination or a backend for activity.

- [ ] **Step 5: Verify desktop and narrow home contracts**

Run: `npx playwright test tests/global-home.spec.ts`

Expected: all global-home scenarios PASS across configured projects.

- [ ] **Step 6: Commit**

```bash
git add src/lib/components/Header.svelte src/lib/components/GlobalHome.svelte src/lib/i18n/translations.ts tests/global-home.spec.ts
git commit -m "feat(docs): strengthen global documentation navigation"
```

---

### Task 3: Real Contributing and Support Guides with Useful Icons

**Files:**
- Create: `src/lib/components/SharedGuide.svelte`
- Create: `src/routes/contributing/+page.svelte`
- Create: `src/routes/support/+page.svelte`
- Create: `src/routes/pt-BR/contributing/+page.svelte`
- Create: `src/routes/pt-BR/support/+page.svelte`
- Modify: `src/lib/components/GettingStarted.svelte:1-11`
- Modify: `tests/global-home.spec.ts`

**Interfaces:**
- Consumes: repository contribution and security policies, route locale and installed Lucide icons.
- Produces: four deployable localized routes and meaningful Getting Started iconography.

- [ ] **Step 1: Add failing route and icon tests**

Append to `tests/global-home.spec.ts`:

```ts
test("shared guides are localized public routes", async ({ page }) => {
  for (const [path, heading] of [
    ["/contributing", "Contributing to Phoxia Docs"],
    ["/support", "Support and troubleshooting"],
    ["/pt-BR/contributing", "Como contribuir com a Phoxia Docs"],
    ["/pt-BR/support", "Suporte e solução de problemas"]
  ] as const) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  }
  await page.goto("/support");
  await expect(page.getByRole("link", { name: /private vulnerability reporting/i })).toHaveAttribute("href", /security\/advisories/);
});

test("getting started uses labeled product choices and decorative Lucide icons", async ({ page }) => {
  await page.goto("/getting-started");
  await expect(page.locator(".choices svg")).toHaveCount(2);
  await expect(page.locator(".principles svg")).toHaveCount(3);
  await expect(page.locator("svg[aria-hidden='true']")).toHaveCount(5);
});
```

- [ ] **Step 2: Run the tests and confirm the routes are absent**

Run: `npx playwright test tests/global-home.spec.ts --project=desktop`

Expected: FAIL with 404 responses for Contributing and Support.

- [ ] **Step 3: Create one localized shared-guide component**

Create `SharedGuide.svelte` with props:

```ts
type Kind = "contributing" | "support";
let { kind, locale = "en" } = $props<{ kind: Kind; locale?: Locale }>();
```

For `contributing`, render the verified rules from `CONTRIBUTING.md`: read project instructions, open an issue before large IA or cross-domain changes, run `npm run verify`, update durable records, and never commit credentials, personal data, private work or incompatible copied content. Link normal proposals to `https://github.com/phoxia/phoxia-docs/issues/new`.

For `support`, render three explicit paths:

```text
Documentation problem: search first, then report the affected route and expected behavior in a public issue.
Build or command problem: include the product version, command, sanitized output and reproduction steps.
Security vulnerability: do not use a public issue; use GitHub private vulnerability reporting.
```

Use `https://github.com/phoxia/phoxia-docs/security/advisories/new` for private reporting and state that the page promises no response SLA.

Use one simple article layout with eyebrow, heading, lead and bordered sections. Titles must use `Phoxia • Contributing` and `Phoxia • Support`.

- [ ] **Step 4: Add four thin route wrappers**

Each route renders only the shared component with fixed props, for example:

```svelte
<script lang="ts">
  import SharedGuide from "$lib/components/SharedGuide.svelte";
</script>
<SharedGuide kind="contributing" locale="en" />
```

Use `locale="pt-BR"` under the localized route tree.

- [ ] **Step 5: Replace generic symbols in Getting Started**

Import `Bot`, `Languages`, `ScrollText`, `ShieldCheck` and `Tags`. Put `Bot` and `ScrollText` at the start of the two product cards. Render the three principles as icon, title text pairs using `Tags`, `Languages` and `ShieldCheck`. All five icons use `aria-hidden="true"`; the surrounding text remains the accessible label.

- [ ] **Step 6: Verify routes, localization and icon count**

Run: `npx playwright test tests/global-home.spec.ts`

Expected: all shared-route and Getting Started tests PASS.

- [ ] **Step 7: Commit**

```bash
git add src/lib/components/SharedGuide.svelte src/lib/components/GettingStarted.svelte src/routes/contributing src/routes/support src/routes/pt-BR/contributing src/routes/pt-BR/support tests/global-home.spec.ts
git commit -m "feat(docs): add contribution and support guides"
```

---

### Task 4: Quick Start Return Path

**Files:**
- Modify: `src/lib/components/QuickStart.svelte:1-25`
- Modify: `src/lib/i18n/translations.ts`
- Modify: `tests/quickstart.spec.ts`

**Interfaces:**
- Consumes: `version`, `locale`, `docsHref`, `document.referrer` and current origin.
- Produces: a visible localized anchor returning to the exact previous Docs page or versioned Kit home.

- [ ] **Step 1: Add failing return-path tests**

Append to `tests/quickstart.spec.ts`:

```ts
test("Quick Start returns to the referring Docs page", async ({ page }) => {
  await page.goto("/kit/1.0.2/installation");
  await page.getByRole("link", { name: "Quick Start", exact: true }).click();
  const back = page.getByRole("link", { name: "Back to Kit docs" });
  await expect(back).toHaveAttribute("href", "/kit/1.0.2/installation");
  await back.click();
  await expect(page).toHaveURL(/\/kit\/1\.0\.2\/installation$/);
});

test("direct Quick Start visits use the versioned Kit home fallback", async ({ page }) => {
  await page.goto("/kit/1.0.0/quick-start");
  await expect(page.getByRole("link", { name: "Back to Kit docs" })).toHaveAttribute("href", "/kit/1.0.0");
  await page.goto("/pt-BR/kit/1.0.2/quick-start");
  await expect(page.getByRole("link", { name: "Voltar para a documentação do Kit" })).toHaveAttribute("href", "/pt-BR/kit/1.0.2");
});
```

- [ ] **Step 2: Run the focused Quick Start tests**

Run: `npx playwright test tests/quickstart.spec.ts --project=desktop`

Expected: FAIL because the back link does not exist.

- [ ] **Step 3: Add a safe same-origin referrer fallback**

Import `docsHref` and `onMount`. Initialize:

```ts
let backHref = $state(docsHref("kit", version, "", locale));
onMount(() => {
  if (!document.referrer) return;
  const referrer = new URL(document.referrer);
  if (referrer.origin === location.origin && referrer.pathname !== location.pathname) {
    backHref = `${referrer.pathname}${referrer.search}${referrer.hash}`;
  }
});
```

Add before `.intro`:

```svelte
<a class="back" href={backHref}>← {copy.back}</a>
```

Add `back: "Back to Kit docs"` and `back: "Voltar para a documentação do Kit"` to the locale copies. Style `.back` as a visible 44 px text action with focus-visible outline.

- [ ] **Step 4: Verify direct, referred, localized and narrow behavior**

Run: `npx playwright test tests/quickstart.spec.ts`

Expected: all Quick Start scenarios PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/components/QuickStart.svelte src/lib/i18n/translations.ts tests/quickstart.spec.ts
git commit -m "feat(docs): add a Quick Start return path"
```

---

### Task 5: Preserve Archived Guides and Publish Guided Latest Revisions

**Files:**
- Modify: `src/lib/content/products.ts:42-100`
- Modify: `src/lib/content/products.test.ts`
- Create: `content/kit/revisions/1.0.2/en/HOW-TO-USE-SKILLS.md`
- Create: `content/kit/revisions/1.0.2/en/PROJECT-LIFECYCLE.md`
- Create: `content/kit/revisions/1.0.2/en/VISUAL-FIDELITY.md`
- Create: `content/kit/revisions/1.0.2/en/{DOCUMENTATION-STANDARD,FAILURE-ABUSE-RECOVERY,GLOBAL-LEGAL-READINESS,PROJECT-NAMING,RFC-GOVERNANCE,DOCUMENTATION-GOVERNANCE}.md`
- Create: matching nine files under `content/kit/revisions/1.0.2/pt-BR/`

**Interfaces:**
- Consumes: existing `revision(...)`, immutable 1.0.0 and 1.0.1 manifests and safe internal article links.
- Produces: R2 content used only by Kit 1.0.2 while archived versions retain R1 sources.

- [ ] **Step 1: Add catalog regression tests for revision ownership**

Append to `src/lib/content/products.test.ts`:

```ts
test("guided revisions affect only the latest Kit manifest", () => {
  assert.equal(getDocument("kit", "1.0.0", "how-to-use-skills")?.id, "kit-how-to-use-skills-r1");
  assert.equal(getDocument("kit", "1.0.0", "project-lifecycle")?.id, "kit-project-lifecycle-r1");
  assert.equal(getDocument("kit", "1.0.1", "rfc-governance")?.id, "kit-rfc-governance-r1");
  assert.equal(getDocument("kit", "1.0.2", "how-to-use-skills")?.id, "kit-how-to-use-skills-r2");
  assert.equal(getDocument("kit", "1.0.2", "project-lifecycle")?.id, "kit-project-lifecycle-r2");
  assert.equal(getDocument("kit", "1.0.2", "rfc-governance")?.id, "kit-rfc-governance-r2");
  assert.match(getDocument("kit", "1.0.2", "documentation-governance")!.translations.en.source, /revisions\/1\.0\.2/);
});
```

- [ ] **Step 2: Run the catalog test and observe R1 in the latest manifest**

Run: `node --test src/lib/content/products.test.ts`

Expected: FAIL because Kit 1.0.2 still references the base revisions.

- [ ] **Step 3: Add latest-only revision objects**

Create `kitGuided` after `kitGovernance` with R2 revisions for these slugs:

```ts
const kitGuided = [
  revision("kit-how-to-use-skills-r2", "how-to-use-skills", "workflows", "1.0.2", "1.0.2", "HOW-TO-USE-SKILLS", ["Skills", "Choose the right Phoxia skill and continue into exact reference."], ["Skills", "Escolha a skill Phoxia correta e continue para a referência exata."]),
  revision("kit-project-lifecycle-r2", "project-lifecycle", "workflows", "1.0.2", "1.0.2", "PROJECT-LIFECYCLE", ["Project lifecycle", "Choose a workflow, then follow the project from discovery through operation."], ["Ciclo de vida do projeto", "Escolha um workflow e acompanhe o projeto da descoberta à operação."]),
  revision("kit-visual-fidelity-r2", "visual-fidelity", "workflows", "1.0.2", "1.0.2", "VISUAL-FIDELITY", ["Visual fidelity", "Move from approved reference to verified visual result."], ["Fidelidade visual", "Avance da referência aprovada ao resultado visual verificado."]),
  revision("kit-documentation-standard-r2", "documentation-standard", "governance", "1.0.2", "1.0.2", "DOCUMENTATION-STANDARD", ["Documentation standard", "Choose the durable documentation owned by a project."], ["Padrão de documentação", "Escolha a documentação durável mantida pelo projeto."]),
  revision("kit-failure-abuse-recovery-r2", "failure-abuse-recovery", "governance", "1.0.2", "1.0.2", "FAILURE-ABUSE-RECOVERY", ["Failure, abuse and recovery", "Analyze significant feature failure and recovery before release."], ["Falhas, abuso e recuperação", "Analise falhas e recuperação de funcionalidades significativas antes do release."]),
  revision("kit-global-legal-readiness-r2", "global-legal-readiness", "governance", "1.0.2", "1.0.2", "GLOBAL-LEGAL-READINESS", ["Global legal readiness", "Identify legal engineering questions without claiming compliance."], ["Prontidão jurídica global", "Identifique questões jurídicas de engenharia sem alegar conformidade."]),
  revision("kit-project-naming-r2", "project-naming", "governance", "1.0.2", "1.0.2", "PROJECT-NAMING", ["Naming", "Apply stable application, package and page names."], ["Nomenclatura", "Aplique nomes estáveis para aplicações, pacotes e páginas."]),
  revision("kit-rfc-governance-r2", "rfc-governance", "governance", "1.0.2", "1.0.2", "RFC-GOVERNANCE", ["RFC, ADR and Feature Record governance", "Choose the correct durable decision record by scope."], ["Governança de RFC, ADR e Feature Record", "Escolha o registro durável correto de acordo com o escopo."]),
  revision("kit-documentation-governance-r2", "documentation-governance", "governance", "1.0.2", "1.0.2", "DOCUMENTATION-GOVERNANCE", ["Documentation governance", "Keep public behavior and durable records synchronized."], ["Governança da documentação", "Mantenha comportamento público e registros duráveis sincronizados."])
];
const guidedBySlug = new Map(kitGuided.map((item) => [item.slug, item]));
const kitLatestBase = kitBase.map((item) => guidedBySlug.get(item.slug) ?? item);
const kitLatestGovernance = guidedBySlug.get(kitGovernance.slug) ?? kitGovernance;
```

Include `kitGuided` in `revisions`, and use `kitLatestBase` plus `kitLatestGovernance.id` only for the 1.0.2 manifest. Leave 1.0.0 and 1.0.1 arrays unchanged.

- [ ] **Step 4: Write the Skills and Visual Fidelity guides in both locales**

Use this exact Skills structure in English:

```markdown
# Skills

Skills are focused instruction packages. Start with the problem you need to solve, not with a skill name. Repository instructions and approved records remain authoritative.

## Choose a core skill

| Skill | What it does | Use when | Continue to |
|---|---|---|---|
| `$phoxia-devkit` | Routes work to the correct Phoxia workflow. | You need orientation, setup, lifecycle, review, docs, operations, release or handoff. | [Exact behavior](/kit/1.0.2/skills-reference#phoxia-devkit) |
| `$phoxia-dev` | Plans, implements, debugs, reviews and tests from repository evidence. | You are delivering or validating software behavior. | [Exact behavior](/kit/1.0.2/skills-reference#phoxia-dev) |
| `$phoxia-project` | Guides project scope, setup, models and audits. | The decision affects the project rather than one code change. | [Exact behavior](/kit/1.0.2/skills-reference#phoxia-project) |
| `$phoxia-docs` | Creates and checks durable project documentation. | System, data, operations, ADR, Feature Record or changelog documentation must change. | [Exact behavior](/kit/1.0.2/skills-reference#phoxia-docs) |
| `$phoxia-ui` | Turns visual evidence into a contract and screenshot verification. | UI must match an approved Figma, HTML or screenshot reference. | [Exact behavior](/kit/1.0.2/skills-reference#phoxia-ui) |
| `$phoxia-release` | Classifies and prepares a semantic release. | Public compatibility, migration, rollout or rollback must be decided. | [Exact behavior](/kit/1.0.2/skills-reference#phoxia-release) |
| `$phoxia-handoff` | Records durable state and the exact next action. | Work pauses or changes owner. | [Exact behavior](/kit/1.0.2/skills-reference#phoxia-handoff) |
| `$phoxia-core-language` | Loads only detected language and framework guidance. | Stack-specific implementation, review, debugging or optimization begins. | [Exact behavior](/kit/1.0.2/skills-reference#phoxia-core-language) |

## Choose a profile-specific skill

| Skill | Available in | Use when | Continue to |
|---|---|---|---|
| `$phoxia-open` | `phoxia` | Phoxia standards, RFCs, Pulse events, contracts or open-source readiness are in scope. | [Exact behavior](/kit/1.0.2/skills-reference#phoxia-open) |
| `$phoxia-specialist` | `specialist` | Ownership or distribution is proprietary, internal, client-owned, source-available or dual-licensed. | [Exact behavior](/kit/1.0.2/skills-reference#phoxia-specialist) |

> [!NOTE] The navigator is the default entry when you do not know which skill applies: `$phoxia-devkit project guide`.
```

Use the following exact Portuguese table content while preserving the English `$name` values:

```markdown
# Skills

Skills são pacotes focados de instruções. Comece pelo problema que precisa resolver, não pelo nome de uma skill. As instruções do repositório e os registros aprovados continuam autoritativos.

## Escolha uma skill principal

| Skill | O que faz | Use quando | Continue em |
|---|---|---|---|
| `$phoxia-devkit` | Direciona o trabalho para o fluxo Phoxia correto. | Você precisa de orientação, setup, lifecycle, review, docs, operações, release ou handoff. | [Comportamento exato](/pt-BR/kit/1.0.2/skills-reference#phoxia-devkit) |
| `$phoxia-dev` | Planeja, implementa, depura, revisa e testa a partir de evidências do repositório. | Você está entregando ou validando comportamento de software. | [Comportamento exato](/pt-BR/kit/1.0.2/skills-reference#phoxia-dev) |
| `$phoxia-project` | Orienta escopo, setup, modelos e auditorias do projeto. | A decisão afeta o projeto, não apenas uma alteração de código. | [Comportamento exato](/pt-BR/kit/1.0.2/skills-reference#phoxia-project) |
| `$phoxia-docs` | Cria e verifica documentação durável do projeto. | Documentação de sistema, dados, operações, ADR, Feature Record ou changelog precisa mudar. | [Comportamento exato](/pt-BR/kit/1.0.2/skills-reference#phoxia-docs) |
| `$phoxia-ui` | Transforma evidência visual em contrato e verificação por screenshots. | A UI precisa corresponder a uma referência aprovada de Figma, HTML ou screenshot. | [Comportamento exato](/pt-BR/kit/1.0.2/skills-reference#phoxia-ui) |
| `$phoxia-release` | Classifica e prepara um release semântico. | Compatibilidade pública, migração, rollout ou rollback precisa ser decidido. | [Comportamento exato](/pt-BR/kit/1.0.2/skills-reference#phoxia-release) |
| `$phoxia-handoff` | Registra estado durável e a próxima ação exata. | O trabalho pausa ou muda de responsável. | [Comportamento exato](/pt-BR/kit/1.0.2/skills-reference#phoxia-handoff) |
| `$phoxia-core-language` | Carrega apenas a orientação da linguagem e framework detectados. | Começa uma implementação, revisão, depuração ou otimização específica da stack. | [Comportamento exato](/pt-BR/kit/1.0.2/skills-reference#phoxia-core-language) |

## Escolha uma skill específica de perfil

| Skill | Disponível em | Use quando | Continue em |
|---|---|---|---|
| `$phoxia-open` | `phoxia` | Padrões Phoxia, RFCs, eventos Pulse, contratos ou prontidão open-source estão no escopo. | [Comportamento exato](/pt-BR/kit/1.0.2/skills-reference#phoxia-open) |
| `$phoxia-specialist` | `specialist` | Propriedade ou distribuição é proprietária, interna, de cliente, source-available ou dual-license. | [Comportamento exato](/pt-BR/kit/1.0.2/skills-reference#phoxia-specialist) |

> [!NOTE] O navigator é a entrada padrão quando você não sabe qual skill usar: `$phoxia-devkit project guide`.
```

Create `PROJECT-LIFECYCLE.md` with the existing Brainstorm, Decide, Bootstrap, Build, Synchronize, Release and Operate sections after this exact chooser:

```markdown
# Project lifecycle

Use the narrowest workflow that matches the current intent. Human approval remains between a proposal and any material change.

## Choose a workflow

| Intent | Start with | Expected result | Exact flow |
|---|---|---|---|
| Find the next project step | `$phoxia-devkit project guide` | Evidence-backed next action | [Project flow](/kit/1.0.2/workflow-reference#project-flow) |
| Deliver a capability | `$phoxia-devkit feature start` | Scoped feature, record, implementation and verification | [Feature and fix flow](/kit/1.0.2/workflow-reference#feature-and-fix-flow) |
| Correct a defect | `$phoxia-devkit fix start` | Reproduction, regression test and root-cause fix | [Feature and fix flow](/kit/1.0.2/workflow-reference#feature-and-fix-flow) |
| Assess risk or correctness | `$phoxia-devkit review change` | Evidence, confidence and unresolved decisions | [Review flow](/kit/1.0.2/workflow-reference#review-flow) |
| Update durable records | `$phoxia-devkit docs check` | Evidence-aligned docs and records | [Documentation flow](/kit/1.0.2/workflow-reference#documentation-flow) |
| Prepare a release | `$phoxia-devkit release analyze` | Version recommendation, compatibility and rollback plan | [Release flow](/kit/1.0.2/workflow-reference#release-flow) |
| Operate or transfer work | `$phoxia-devkit operate readiness` or `handoff` | Operational evidence or durable continuation state | [Operations and handoff](/kit/1.0.2/workflow-reference#operations-and-handoff) |
```

The Portuguese file uses `Escolha um workflow`, `Intenção`, `Comece com`, `Resultado esperado` and `Fluxo exato`; it preserves every command and uses `/pt-BR/kit/1.0.2/workflow-reference#...` destinations. Preserve the seven existing lifecycle sections after the table.

Use this Visual Fidelity sequence in both locales:

```markdown
# Visual fidelity

Use this workflow when a real design reference must become a verified interface. The result is evidence, not a subjective claim that two screens look close.

## Follow the evidence chain

| Stage | What happens | Output |
|---|---|---|
| Reference | Record the approved Figma, HTML or screenshot and its hash. | Immutable design evidence |
| Contract | Record viewport, fonts, tokens, dimensions, assets, interactions, states and accessibility. | `design/VISUAL-CONTRACT.md` |
| Implement | Build only the approved behavior using repository conventions. | Reviewable UI change |
| Compare | Render baseline and current at the same viewport and produce a pixel diff. | Baseline, current and diff |
| Approve | A human reviews differences before a baseline changes. | Approval evidence |

## Boundaries

Do not replace a baseline only to make CI pass. Do not call alternative mockups visual regression. For exact files, thresholds and responsive checks, continue to [Visual Fidelity reference](/kit/1.0.2/visual-fidelity-reference).
```

- [ ] **Step 5: Write the six Governance guides with a consistent opening contract**

Every English file begins after its H1 with a four-column table:

```markdown
| Applies when | Produces | Owner or approver | Complete when |
|---|---|---|---|
```

Populate the English rows exactly as follows:

| File | Applies when | Produces | Owner or approver | Complete when |
|---|---|---|---|---|
| `DOCUMENTATION-STANDARD.md` | A project needs durable system, data, operations, UX, legal or decision documentation. | The minimum files plus evidence-backed domain records. | Repository maintainer and named domain owners. | Links, models, examples and deployed behavior agree. |
| `FAILURE-ABUSE-RECOVERY.md` | A significant feature handles identity, money, personal data, migration, async work, privilege, public APIs or critical UI. | A failure, abuse and recovery matrix. | Feature owner with security and operations review where relevant. | Each material failure has detection, prevention, degraded behavior, recovery and a test. |
| `GLOBAL-LEGAL-READINESS.md` | A public product may process accounts, analytics, ads, payments, minors or personal data. | An engineering readiness assessment and unresolved legal questions. | Product owner with qualified legal review. | Markets, purposes, retention, rights, incidents and required notices are explicit. |
| `PROJECT-NAMING.md` | A new application, shared package or public page is named. | Stable repository and page names. | Project maintainer. | Names follow the documented vocabulary and public titles use `Phoxia • Page`. |
| `RFC-GOVERNANCE.md` | A durable decision or significant capability must be recorded. | An RFC, ADR or Feature Record selected by scope. | The authority named by the affected repositories. | Identity, status, translations, locks and implementation evidence agree. |
| `DOCUMENTATION-GOVERNANCE.md` | Public behavior, workflow, route, command or compatibility changes. | Updated public docs, changelog entry and the correct durable record. | Repository maintainer and public-contract owner. | Links, examples, version metadata and relevant tests agree. |

Use these exact Portuguese headers and rows:

| Arquivo | Aplica-se quando | Produz | Responsável ou aprovador | Concluído quando |
|---|---|---|---|---|
| `DOCUMENTATION-STANDARD.md` | Um projeto precisa de documentação durável de sistema, dados, operações, UX, legal ou decisões. | Os arquivos mínimos e registros de domínio baseados em evidência. | Mantenedor do repositório e responsáveis nomeados pelos domínios. | Links, modelos, exemplos e comportamento implantado concordam. |
| `FAILURE-ABUSE-RECOVERY.md` | Uma funcionalidade significativa trata identidade, dinheiro, dados pessoais, migração, trabalho assíncrono, privilégio, APIs públicas ou UI crítica. | Uma matriz de falhas, abuso e recuperação. | Responsável pela funcionalidade, com revisão de segurança e operações quando aplicável. | Cada falha material tem detecção, prevenção, comportamento degradado, recuperação e teste. |
| `GLOBAL-LEGAL-READINESS.md` | Um produto público pode processar contas, analytics, anúncios, pagamentos, menores ou dados pessoais. | Uma avaliação de prontidão de engenharia e questões jurídicas não resolvidas. | Responsável pelo produto, com revisão jurídica qualificada. | Mercados, finalidades, retenção, direitos, incidentes e avisos necessários estão explícitos. |
| `PROJECT-NAMING.md` | Uma nova aplicação, pacote compartilhado ou página pública recebe um nome. | Nomes estáveis de repositório e página. | Mantenedor do projeto. | Os nomes seguem o vocabulário documentado e títulos públicos usam `Phoxia • Página`. |
| `RFC-GOVERNANCE.md` | Uma decisão durável ou funcionalidade significativa precisa ser registrada. | Uma RFC, ADR ou Feature Record selecionada pelo escopo. | A autoridade nomeada pelos repositórios afetados. | Identidade, status, traduções, locks e evidência de implementação concordam. |
| `DOCUMENTATION-GOVERNANCE.md` | Comportamento público, workflow, rota, comando ou compatibilidade muda. | Docs públicas atualizadas, entrada no changelog e o registro durável correto. | Mantenedor do repositório e responsável pelo contrato público. | Links, exemplos, metadados de versão e testes relevantes concordam. |

After the opening row, preserve the existing normative rules. Add the following navigation sentence at the end of each Governance file:

```markdown
Continue to [Skills reference](/kit/1.0.2/skills-reference) for the responsible workflow package and [Workflow reference](/kit/1.0.2/workflow-reference) for the exact sequence.
```

For RFC governance, insert this decision table before the existing identity rules:

```markdown
| Scope | Record |
|---|---|
| Cross-domain, platform, ownership, security, privacy or governance decision | RFC analysis |
| Important local technical decision | ADR |
| Significant capability with flows, failures, tests and rollout | Feature Record |
```

Keep the legal disclaimer, minors, advertising, authentication, documentation file tree, failure matrix columns and naming lists from the R1 sources. Do not weaken or remove them.

- [ ] **Step 6: Run catalog and article tests**

Run: `node --test src/lib/content/products.test.ts src/lib/content/article.test.ts`

Expected: all tests PASS; archived versions resolve R1 and 1.0.2 resolves R2.

- [ ] **Step 7: Commit**

```bash
git add src/lib/content/products.ts src/lib/content/products.test.ts content/kit/revisions/1.0.2/en content/kit/revisions/1.0.2/pt-BR
git commit -m "docs(kit): add guided workflow and governance revisions"
```

---

### Task 6: Exact Skills Reference Anchors and Guided Article Verification

**Files:**
- Modify: `content/kit/revisions/1.0.2/en/SKILLS-REFERENCE.md`
- Modify: `content/kit/revisions/1.0.2/pt-BR/SKILLS-REFERENCE.md`
- Modify: `tests/kit-docs.spec.ts`

**Interfaces:**
- Consumes: generated heading IDs and links from the Skills orientation page.
- Produces: stable `#phoxia-*` targets with exact purpose, trigger and boundary.

- [ ] **Step 1: Add failing guided-content browser tests**

Append to `tests/kit-docs.spec.ts`:

```ts
test("latest Skills guide explains every skill and links to exact reference", async ({ page }) => {
  await page.goto("/kit/1.0.2/how-to-use-skills");
  await expect(page.getByRole("heading", { name: "Choose a core skill" })).toBeVisible();
  await expect(page.locator("article code").filter({ hasText: /^\$phoxia-/ })).toHaveCount(10);
  await expect(page.getByRole("link", { name: "Exact behavior" }).first()).toHaveAttribute("href", "/kit/1.0.2/skills-reference#phoxia-devkit");
  await page.goto("/kit/1.0.2/skills-reference#phoxia-devkit");
  await expect(page.getByRole("heading", { name: "phoxia-devkit", exact: true })).toBeVisible();
});

test("latest Governance guides explain applicability and retain archived content", async ({ page }) => {
  await page.goto("/kit/1.0.2/rfc-governance");
  await expect(page.getByRole("columnheader", { name: "Applies when" })).toBeVisible();
  await expect(page.getByRole("cell", { name: "RFC analysis" })).toBeVisible();
  await page.goto("/kit/1.0.1/rfc-governance");
  await expect(page.getByRole("columnheader", { name: "Applies when" })).toHaveCount(0);
  await expect(page.getByText("Draft RFCs have a slug and no number.")).toBeVisible();
});

test("latest Project lifecycle starts with a workflow chooser", async ({ page }) => {
  await page.goto("/kit/1.0.2/project-lifecycle");
  await expect(page.getByRole("heading", { name: "Choose a workflow" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Project flow" })).toHaveAttribute("href", "/kit/1.0.2/workflow-reference#project-flow");
  await page.goto("/kit/1.0.1/project-lifecycle");
  await expect(page.getByRole("heading", { name: "Choose a workflow" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Brainstorm" })).toBeVisible();
});

test("Portuguese guided articles preserve localized navigation", async ({ page }) => {
  await page.goto("/pt-BR/kit/1.0.2/how-to-use-skills");
  await expect(page.getByRole("heading", { name: "Escolha uma skill principal" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Comportamento exato" }).first()).toHaveAttribute("href", "/pt-BR/kit/1.0.2/skills-reference#phoxia-devkit");
});
```

- [ ] **Step 2: Run the focused browser tests**

Run: `npx playwright test tests/kit-docs.spec.ts --project=desktop`

Expected: FAIL because per-skill Reference headings do not exist yet.

- [ ] **Step 3: Add exact skill detail headings after the current tables**

Add `## Skill details` and one H3 per installed name. Each section uses this exact compact shape:

```markdown
### phoxia-devkit

**Purpose:** Routes setup, lifecycle, review, documentation, operations, release, preferences and handoff.

**Use when:** You need the correct Phoxia entry point or must coordinate more than one focused workflow.

**Boundary:** It delegates implementation, documentation, release, UI and handoff work; it does not broaden the user's authority.
```

Create all ten H3 sections. Use the existing table's exact Purpose and Use-it-for cells for each skill, and use these exact boundaries:

| Skill | Boundary |
|---|---|
| `phoxia-core-language` | Loads only detected stack guidance and does not install or convert the stack. |
| `phoxia-dev` | Works within the requested plan, implementation, debug, review, test or optimization mode. |
| `phoxia-devkit` | Delegates focused work and never broadens the user's authority. |
| `phoxia-docs` | Preserves historical decisions and reports evidence drift instead of silently rewriting it. |
| `phoxia-handoff` | Records durable state and exact next action, not hidden reasoning. |
| `phoxia-project` | Bootstraps only approved scope; brainstorming does not scaffold. |
| `phoxia-release` | Prepares evidence but does not tag, publish or deploy. |
| `phoxia-ui` | Requires approved visual evidence and never replaces a baseline merely to pass CI. |
| `phoxia-open` | Applies Phoxia open-source governance only in the `phoxia` profile. |
| `phoxia-specialist` | Never describes field-of-use or commercial restrictions as open source. |

Translate Purpose, Use when and Boundary into Portuguese, but keep each H3, command, profile and URL byte-identical so fragments remain locale-stable.

Change links in the Portuguese Skills guide to use `/pt-BR/kit/1.0.2/skills-reference#phoxia-*` and label them `Comportamento exato`.

- [ ] **Step 4: Run catalog and browser verification**

Run: `node --test src/lib/content/article.test.ts src/lib/content/products.test.ts && npx playwright test tests/kit-docs.spec.ts`

Expected: all selected unit and browser tests PASS.

- [ ] **Step 5: Commit**

```bash
git add content/kit/revisions/1.0.2/en/SKILLS-REFERENCE.md content/kit/revisions/1.0.2/pt-BR/SKILLS-REFERENCE.md tests/kit-docs.spec.ts
git commit -m "docs(kit): connect Skills guidance to exact reference"
```

---

### Task 7: Durable Record, Visual Contract and Full Verification

**Files:**
- Modify: `docs/records/FEAT-0003-public-docs-discovery-and-rfcs.md`
- Modify: `design/VISUAL-CONTRACT.md`
- Modify: `DESIGN-BACKLOG.md`
- Modify: `CHANGELOG.md`
- Test: all unit and Playwright suites

**Interfaces:**
- Consumes: completed UI, content, route and test evidence.
- Produces: append-only feature history, updated visual contract and verified handoff.

- [ ] **Step 1: Append the guided-navigation amendment to FEAT-0003**

Append, without rewriting existing sections:

```markdown
## Guided navigation amendment

The global header makes documentation search the primary centered desktop action and preserves a compact accessible mobile trigger. Shared Documentation links to real Getting Started, RFC, Contributing and Support routes. Recent Activity shows four entries and links to a localized complete index.

Latest Kit Skills, Workflow and Governance guidance now explains applicability, expected output and authority before linking to stable Reference sections. Archived Kit manifests keep their original article revisions. Safe article links remain limited to HTTPS, root-relative Docs paths and same-page fragments.

Quick Start exposes a same-origin return path with a versioned Kit-home fallback. Product availability badges and shared cards retain centered, responsive geometry.
```

- [ ] **Step 2: Update the visual contract from measured implementation evidence**

Record:

- centered desktop search width and compact breakpoint;
- equal Shared Documentation cards;
- recent-activity home and localized index states;
- centered availability badges;
- Quick Start back-link states;
- Skills, Governance and Reference linking behavior;
- 1440 × 900, 768 × 1024, 390 × 844 and 320 × 720 review viewports.

Add new temporary capture names and SHA-256 hashes only after producing them. Keep approved baseline files unchanged pending explicit approval.

- [ ] **Step 3: Record the public manifest change**

Append this bullet under `CHANGELOG.md` → `Unreleased`:

```markdown
- Improved Kit 1.0.2 Skills, Visual Fidelity and Governance guides with guided choices and links to exact references.
```

- [ ] **Step 4: Remove delivered items from the design backlog**

Remove only items fully covered by tests and the visual contract: centered search, Shared Documentation links, activity index, badge alignment, useful icons, Quick Start return path and guided Skills/Governance content. Keep RFC drafting, release work and approved-baseline promotion pending.

- [ ] **Step 5: Run the complete verification chain**

Run:

```bash
npm run verify
git diff --check
```

Expected:

- Node unit tests PASS;
- `svelte-check` reports zero errors and warnings;
- static build succeeds;
- public-boundary validation succeeds;
- Playwright suite passes with only intentional viewport skips;
- `git diff --check` prints no output.

- [ ] **Step 6: Capture visual review evidence without changing approved baselines**

Capture current implementation at the four contracted viewports for:

```text
global-home
getting-started
skills-guide
governance-guide
quick-start-referrer
quick-start-direct
```

Store review captures under `/tmp/phoxia-docs-guided-review-2026-07-15/`, compute `sha256sum`, inspect each image and record hashes in `design/VISUAL-CONTRACT.md`. Do not copy them into `design/screenshots/` until the maintainer approves them.

- [ ] **Step 7: Commit the durable evidence**

```bash
git add docs/records/FEAT-0003-public-docs-discovery-and-rfcs.md design/VISUAL-CONTRACT.md DESIGN-BACKLOG.md CHANGELOG.md
git commit -m "docs: record guided documentation behavior"
```

- [ ] **Step 8: Prepare the handoff**

Report:

- objective and final state;
- commits created;
- changed files and public routes;
- exact `npm run verify` results;
- temporary screenshot directory and pending approval;
- RFC candidates remain analysis-only;
- no release, deployment, push or changelog-repository change occurred;
- exact next action is maintainer visual review and optional screenshot-baseline approval.

---

## Release and RFC Follow-up

This plan does not release anything. If the compatible Docs feature is later published from the current pre-1.0 package, run `$phoxia-release analyze`; the expected recommendation is a minor version subject to human approval.

After this plan is accepted and completed, analyze these three candidates independently with `$phoxia-open rfc-analyze`: public surface ownership, product release metadata contract, and public decision publication boundary. Create no draft until the maintainer approves that candidate's scope.
