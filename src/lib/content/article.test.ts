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
