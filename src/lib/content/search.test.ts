import assert from "node:assert/strict";
import test from "node:test";
import { searchPublic } from "./search.ts";

test("finds current public product documentation", () => {
  const results = searchPublic("project configuration", "all", "en");
  assert.equal(results[0]?.href, "/kit/1.0.2/project-configuration");
  assert.equal(results[0]?.type, "docs");
});

test("returns no internal or uncommitted RFC metadata", () => {
  assert.deepEqual(searchPublic("Vault-only", "rfcs", "en"), []);
});
