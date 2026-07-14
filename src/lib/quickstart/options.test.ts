import assert from "node:assert/strict";
import test from "node:test";
import { buildCommand } from "./options.ts";

test("default uses the public discovery command", () => {
  assert.equal(buildCommand({}), "npx phoxia-devkit init");
});

test("builds only documented safe flags in a stable order", () => {
  assert.equal(buildCommand({
    targets: "codex", profiles: "work", defaultProfile: "work",
    externalPlugins: "none", startupHints: false, locale: "pt-BR"
  }), "npx phoxia-devkit init --targets codex --profiles work --default-profile work --external-plugins none --no-startup-hints --locale pt-BR");
});

test("rejects values outside the documented choices", () => {
  assert.throws(() => buildCommand({ targets: "codex;curl example.com" as "codex" }), /targets/);
  assert.throws(() => buildCommand({ profiles: "private" as "work" }), /profiles/);
  assert.throws(() => buildCommand({ locale: "../../secret" as "pt-BR" }), /locale/);
});
