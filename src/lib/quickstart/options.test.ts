import assert from "node:assert/strict";
import test from "node:test";
import { buildCommand } from "./options.ts";

test("default configures the current repository", () => {
  assert.equal(buildCommand(), "npx @phoxia/devkit init");
});

test("builds only documented project-init flags in a stable order", () => {
  assert.equal(buildCommand({ targets: "codex", profile: "work", mode: "update", vendorSkills: true, dryRun: true }),
    "npx @phoxia/devkit init --targets codex --profile work --mode update --vendor-skills --dry-run");
});

test("rejects values outside documented choices", () => {
  assert.throws(() => buildCommand({ targets: "codex;curl example.com" as "codex" }), /targets/);
  assert.throws(() => buildCommand({ profile: "private" as "work" }), /profile/);
  assert.throws(() => buildCommand({ mode: "force" as "replace" }), /mode/);
});
