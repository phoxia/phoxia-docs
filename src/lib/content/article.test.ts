import assert from "node:assert/strict";
import test from "node:test";
import { loadArticle, renderMarkdown } from "./article.ts";

test("missing Portuguese article falls back to English", () => {
  const result = loadArticle("installation", "pt-BR");
  assert.equal(result?.article.locale, "en");
  assert.equal(result?.fallback, true);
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
    assert.match(result.html, /<table>/);
    assert.match(result.html, /<thead><tr><th scope="col">/);
    assert.match(result.html, /<tbody><tr><td>/);
  }
});

test("the two catalog articles with tables render table markup", () => {
  assert.match(loadArticle("failure-abuse-recovery", "en")!.html, /<table>/);
  assert.match(loadArticle("technology-decision-matrix", "en")!.html, /<table>/);
});
