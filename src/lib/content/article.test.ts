import assert from "node:assert/strict";
import test from "node:test";
import { loadArticle, renderMarkdown } from "./article.ts";

test("released Portuguese articles load without fallback", () => {
  const result = loadArticle("kit", "1.0.2", "installation", "pt-BR");
  assert.equal(result?.translation.title, "Instalação");
  assert.equal(result?.fallback, false);
});

test("Markdown output is sanitized and exposes headings", () => {
  const result = renderMarkdown("# Safe\n\n<script>alert(1)</script>\n\n## Next\n\n```js\nconst x = 1;\n```");
  assert.doesNotMatch(result.html, /<script>/);
  assert.match(result.html, /&lt;script&gt;/);
  assert.deepEqual(result.headings.map(({ id }) => id), ["safe", "next"]);
  assert.match(result.html, /data-code="const x = 1;"/);
});

test("unsafe links stay visible without becoming links", () => {
  const result = renderMarkdown("[Run this](javascript:alert(1)) [Mail](mailto:test@example.com)");
  assert.doesNotMatch(result.html, /href=/);
  assert.match(result.html, /Run this/);
  assert.match(result.html, /Mail/);
});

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

test("an unclosed fence remains escaped code through end of input", () => {
  const result = renderMarkdown("```html\n<img src=x onerror=alert(1)>");
  assert.match(result.html, /<pre>/);
  assert.match(result.html, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.doesNotMatch(result.html, /<img/);
});

test("renders labeled consoles without inserting a blank source line", () => {
  const result = renderMarkdown("```bash terminal · macOS / Linux\n$ phoxia doctor\n```");
  assert.match(result.html, /class="code-header"/);
  assert.match(result.html, />terminal · macOS \/ Linux</);
  assert.match(result.html, /<pre><code class="language-bash">\$ phoxia doctor/);
  assert.doesNotMatch(result.html, /<code[^>]*>\n/);
});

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

test("renders approved callouts and keeps their content escaped", () => {
  const result = renderMarkdown("> [!SECURITY]\n> Never upload <script>alert(1)</script>.");
  assert.match(result.html, /class="callout security"/);
  assert.match(result.html, /&lt;script&gt;/);
  assert.doesNotMatch(result.html, /<script>/);
});

test("duplicate and symbol-only headings receive unique non-empty IDs", () => {
  const result = renderMarkdown("# Repeat\n## Repeat\n## 🎉\n## 🎉");
  assert.deepEqual(result.headings.map(({ id }) => id), ["repeat", "repeat-2", "section", "section-2"]);
});

test("renders both real Markdown table shapes semantically", () => {
  const compact = renderMarkdown("| Scenario | Strong defaults |\n|---|---|\n| CLI | Rust or Go |");
  const wide = renderMarkdown("| Stage | Failure | Impact |\n|---|---|---|\n| Input | Abuse | High |");
  for (const result of [compact, wide]) {
    assert.match(result.html, /<div class="table-scroll" tabindex="0"><table>/);
    assert.match(result.html, /<table>/);
    assert.match(result.html, /<thead><tr><th scope="col">/);
    assert.match(result.html, /<tbody><tr><td>/);
  }
});

test("the two catalog articles with tables render table markup", () => {
  assert.match(loadArticle("kit", "1.0.2", "failure-abuse-recovery", "en")!.html, /<table>/);
  assert.match(loadArticle("kit", "1.0.2", "technology-decision-matrix", "en")!.html, /<table>/);
});

test("loads the selected product version and locale without fallback", () => {
  const result = loadArticle("auditlog", "0.1.0", "installation", "pt-BR");
  assert.equal(result?.translation.title, "Instalação");
  assert.equal(result?.fallback, false);
  assert.match(result?.html ?? "", /phoxia-auditlog/);
});

test("loaded articles expose stable provenance and reading time", () => {
  const result = loadArticle("kit", "1.0.2", "installation", "en")!;
  assert.ok(result.readMinutes >= 1);
  assert.equal(result.archived, false);
  assert.equal(result.updated, "2026-07-14");
  assert.equal(result.sourceUrl, "https://github.com/phoxia/phoxia-docs/blob/main/content/kit/revisions/1.0.0/en/INSTALLATION.md");
  assert.equal(loadArticle("kit", "1.0.0", "installation", "en")!.archived, true);
});
