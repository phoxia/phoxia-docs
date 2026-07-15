import { existsSync } from "node:fs";
import { resolve, sep } from "node:path";
import type { Locale } from "./products.ts";

export interface PublicRfcTranslation {
  title: string;
  abstract: string;
  source: string;
  reviewed?: string;
}

export interface PublicRfc {
  number: string;
  slug: string;
  status: string;
  products: string[];
  topics: string[];
  created: string;
  updated: string;
  decisionDate?: string;
  implementation: string;
  authors?: string[];
  translations: Partial<Record<Locale, PublicRfcTranslation>> & { en: PublicRfcTranslation };
  related: string[];
  curated?: boolean;
}

export function validatePublicRfcs(entries: PublicRfc[]): PublicRfc[] {
  const numbers = new Set<string>();
  const slugs = new Set<string>();
  const publicRoot = resolve("content/rfcs") + sep;

  for (const entry of entries) {
    if (numbers.has(entry.number)) throw new Error(`duplicate RFC number: ${entry.number}`);
    if (slugs.has(entry.slug)) throw new Error(`duplicate RFC slug: ${entry.slug}`);
    numbers.add(entry.number);
    slugs.add(entry.slug);
    for (const translation of Object.values(entry.translations)) {
      if (!translation) continue;
      const source = resolve(translation.source);
      if (!source.startsWith(publicRoot) || !existsSync(source)) throw new Error(`missing public RFC source: ${translation.source}`);
    }
  }

  for (const entry of entries) for (const related of entry.related) {
    if (!slugs.has(related)) throw new Error(`unknown public RFC: ${related}`);
  }
  return entries;
}

export const publicRfcs: PublicRfc[] = validatePublicRfcs([]);
export const getPublicRfc = (slug: string) => publicRfcs.find((rfc) => rfc.slug === slug);
