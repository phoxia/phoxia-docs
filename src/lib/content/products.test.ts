import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import test from "node:test";
import { docsHref, getDocument, getProduct, getVersion, listDocuments, localeHref, parseDocsPath, productHref, products, versionHref } from "./products.ts";

test("publishes the approved immutable product versions", () => {
  assert.deepEqual(getProduct("kit")?.versions.map(({ version }) => version), ["1.0.0", "1.0.1", "1.0.2"]);
  assert.equal(getProduct("kit")?.latestVersion, "1.0.2");
  assert.deepEqual(getProduct("auditlog")?.versions.map(({ version }) => version), ["0.1.0"]);
});

test("every released document has both translations", () => {
  for (const product of products) for (const version of product.versions) {
    for (const document of version.documents.map((id) => product.revisions[id])) {
      assert.ok(document);
      assert.ok(document.translations.en.source);
      assert.ok(document.translations["pt-BR"].source);
    }
  }
});

test("builds canonical versioned locale URLs", () => {
  assert.equal(docsHref("kit", "1.0.2", "installation", "en"), "/kit/1.0.2/installation");
  assert.equal(docsHref("kit", "1.0.2", "installation", "pt-BR"), "/pt-BR/kit/1.0.2/installation");
  assert.equal(localeHref("/kit/1.0.2/installation", "pt-BR"), "/pt-BR/kit/1.0.2/installation");
  assert.equal(localeHref("/pt-BR/kit/1.0.2/installation", "en"), "/kit/1.0.2/installation");
});

test("product selection opens the target stable home", () => {
  assert.equal(productHref("auditlog", "pt-BR"), "/pt-BR/auditlog/0.1.0");
});

test("version selection preserves only an article present in the target", () => {
  assert.equal(versionHref("kit", "1.0.1", "installation", "en"), "/kit/1.0.1/installation");
  assert.equal(versionHref("kit", "1.0.1", "command-reference", "en"), "/kit/1.0.1");
});

test("parses only known versioned documentation paths", () => {
  assert.deepEqual(parseDocsPath("/pt-BR/kit/1.0.2/installation"), { locale: "pt-BR", product: "kit", version: "1.0.2", article: "installation" });
  assert.equal(parseDocsPath("/kit/latest"), undefined);
  assert.equal(parseDocsPath("/kit/99.0.0/installation"), undefined);
});

test("resolves revisions only through the selected release manifest", () => {
  assert.equal(getDocument("kit", "1.0.0", "documentation-governance"), undefined);
  assert.equal(getDocument("kit", "1.0.1", "documentation-governance")?.introduced, "1.0.1");
  assert.equal(getVersion("kit", "99.0.0"), undefined);
});

test("latestVersion is always the final published manifest", () => {
  for (const product of products) assert.equal(product.latestVersion, product.versions.at(-1)?.version);
});

test("latest Kit release includes the complete operational reference", () => {
  const slugs = listDocuments("kit", "1.0.2").map(({ slug }) => slug);
  assert.deepEqual(["command-reference", "skills-reference", "profile-reference", "workflow-reference", "visual-fidelity-reference", "plugins-and-integrations"].filter((slug) => !slugs.includes(slug)), []);
});

test("guided revisions affect only the latest Kit manifest", () => {
  assert.equal(getDocument("kit", "1.0.0", "how-to-use-skills")?.id, "kit-how-to-use-skills-r1");
  assert.equal(getDocument("kit", "1.0.0", "project-lifecycle")?.id, "kit-project-lifecycle-r1");
  assert.equal(getDocument("kit", "1.0.1", "rfc-governance")?.id, "kit-rfc-governance-r1");
  assert.equal(getDocument("kit", "1.0.2", "how-to-use-skills")?.id, "kit-how-to-use-skills-r2");
  assert.equal(getDocument("kit", "1.0.2", "project-lifecycle")?.id, "kit-project-lifecycle-r2");
  assert.equal(getDocument("kit", "1.0.2", "rfc-governance")?.id, "kit-rfc-governance-r2");
  assert.match(getDocument("kit", "1.0.2", "documentation-governance")!.translations.en.source, /revisions\/1\.0\.2/);
});

test("all catalog sources exist and stay inside content", () => {
  for (const product of products) for (const revision of Object.values(product.revisions)) {
    for (const translation of Object.values(revision.translations)) {
      assert.ok(translation.source.startsWith("content/"));
      assert.ok(existsSync(resolve(translation.source)), translation.source);
    }
  }
});
