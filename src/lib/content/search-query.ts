import type { Locale } from "./products.ts";

export type SearchScope = "all" | "rfcs" | "cli" | "api" | string;
export interface SearchEntry {
  id: string;
  title: string;
  description: string;
  href: string;
  type: "docs" | "rfc";
  product: string;
  surface: "cli" | "api" | "rfc";
  version?: string;
  locale: Locale;
  breadcrumb: string;
}

const normalize = (value: string) => value.normalize("NFKD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

export function searchCatalog(entries: SearchEntry[], query: string, scope: SearchScope, locale: Locale): SearchEntry[] {
  const needle = normalize(query);
  return entries
    .filter((entry) => entry.locale === locale)
    .filter((entry) => scope === "all" || (scope === "rfcs" ? entry.type === "rfc" : scope === "cli" || scope === "api" ? entry.surface === scope : entry.product === scope))
    .map((entry, order) => {
      const title = normalize(entry.title), description = normalize(entry.description);
      const rank = !needle ? order : title === needle ? 0 : title.startsWith(needle) ? 1 : title.includes(needle) ? 2 : needle.split(/\s+/).every((word) => title.includes(word)) ? 3 : description.includes(needle) ? 4 : needle.split(/\s+/).every((word) => `${title} ${description}`.includes(word)) ? 5 : -1;
      return { entry, rank, order };
    })
    .filter(({ rank }) => rank >= 0)
    .sort((a, b) => a.rank - b.rank || a.order - b.order)
    .map(({ entry }) => entry);
}
