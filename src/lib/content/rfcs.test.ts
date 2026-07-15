import assert from "node:assert/strict";
import test from "node:test";
import { validatePublicRfcs, type PublicRfc } from "./rfcs.ts";

const publicEntry: PublicRfc = {
  number: "RFC 001",
  slug: "001-public-contract",
  status: "Accepted",
  products: ["kit"],
  topics: ["governance"],
  created: "2026-07-15",
  updated: "2026-07-15",
  implementation: "Not started",
  translations: {
    en: { title: "Public contract", abstract: "An independently authored public contract.", source: "content/rfcs/fixtures/public-contract.md" }
  },
  related: []
};

test("accepts an independently authored public catalog entry", () => {
  assert.deepEqual(validatePublicRfcs([publicEntry]), [publicEntry]);
});

test("rejects duplicate numbers and unknown public relationships", () => {
  assert.throws(() => validatePublicRfcs([publicEntry, { ...publicEntry, slug: "duplicate" }]), /duplicate RFC number/);
  assert.throws(() => validatePublicRfcs([{ ...publicEntry, related: ["999-private"] }]), /unknown public RFC/);
});

test("rejects a catalog entry whose public source is missing", () => {
  const missing = { ...publicEntry, translations: { en: { ...publicEntry.translations.en, source: "content/rfcs/missing.md" } } };
  assert.throws(() => validatePublicRfcs([missing]), /missing public RFC source/);
});
