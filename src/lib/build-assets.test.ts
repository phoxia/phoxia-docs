import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import test from "node:test";
import { join } from "node:path";

test("prerendered pages never expose local file URLs", () => {
  execFileSync("npm", ["run", "build"], { stdio: "pipe" });
  const files = readdirSync("build", { recursive: true })
    .map(String)
    .filter((path) => statSync(join("build", path)).isFile());
  assert.equal(files.some((path) => readFileSync(join("build", path), "utf8").includes("file://")), false);
});
