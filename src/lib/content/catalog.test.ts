import assert from "node:assert/strict";
import test from "node:test";
import { articles } from "./catalog.ts";

test("Kit documentation has unique canonical slugs", () => {
  const slugs = articles.filter((item) => item.locale === "en").map((item) => item.slug);
  assert.ok(slugs.includes("installation"));
  assert.equal(new Set(slugs).size, slugs.length);
});
