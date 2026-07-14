# Docs Task 3 Hardening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix all reviewed Markdown, locale, responsive TOC and clipboard failure findings.

**Architecture:** Extend the existing conservative line renderer in place and reuse current Svelte components. Use native `details`, Selection and Clipboard APIs rather than dependencies.

**Tech Stack:** TypeScript, SvelteKit 2, Svelte 5, Node test, Playwright.

## Global Constraints

- Add no Markdown or AST dependency.
- Preserve Task 2 theme, locale and deployable assets.
- Render only validated source content and safe HTTP(S) links.

---

### Task 1: Markdown edge cases and tables

**Files:**
- Modify: `src/lib/content/article.test.ts`
- Modify: `src/lib/content/article.ts`

**Interfaces:**
- Consumes: `renderMarkdown(markdown: string)`
- Produces: semantic sanitized HTML and unique headings.

- [ ] Add failing assertions for unsafe links, unclosed fences, duplicate/empty heading IDs and a real table fixture.
- [ ] Run `npm test -- src/lib/content/article.test.ts`; expect assertion failures for the missing behavior.
- [ ] Add the minimum line-renderer branches for those cases.
- [ ] Run the focused test; expect all article tests to pass.

### Task 2: Localized index and responsive navigation

**Files:**
- Create: `src/routes/pt-BR/kit/+page.svelte`
- Modify: `src/routes/kit/+page.svelte`
- Modify: `src/lib/components/ArticlePage.svelte`
- Modify: `src/lib/components/TableOfContents.svelte`
- Modify: `tests/kit-docs.spec.ts`

**Interfaces:**
- Consumes: `DocsNav`, `TableOfContents`, article catalog.
- Produces: `/pt-BR/kit` and native collapsible TOC below 1000px.

- [ ] Add failing Playwright expectations for the localized index and `details` TOC.
- [ ] Reuse the Kit index with a locale prop and render responsive TOC variants.
- [ ] Run `npx playwright test tests/kit-docs.spec.ts`; expect the new checks to pass.

### Task 3: Clipboard recovery and completion

**Files:**
- Modify: `src/lib/components/CodeBlock.svelte`
- Modify: `src/lib/components/ArticlePage.svelte`
- Modify: `tests/kit-docs.spec.ts`

**Interfaces:**
- Consumes: generated `.copy-code` buttons and adjacent `pre code`.
- Produces: success/error live status and selected fallback code.

- [ ] Add a failing browser test with rejected `navigator.clipboard.writeText`.
- [ ] Catch the rejection, select the code and publish actionable `aria-live` copy.
- [ ] Run test, check, build and full Playwright.
- [ ] Commit implementation and write the SDD report outside the commit.
