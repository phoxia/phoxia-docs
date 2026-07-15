import { docsHref, listDocuments, products, type Locale } from "./products.ts";
import { publicRfcs } from "./rfcs.ts";
import { searchCatalog, type SearchEntry, type SearchScope } from "./search-query.ts";

export const searchEntries: SearchEntry[] = [
  ...products.flatMap((product) => listDocuments(product.slug, product.latestVersion).flatMap((document) => (["en", "pt-BR"] as Locale[]).map((locale) => ({
    id: `${product.slug}:${document.slug}:${locale}`,
    title: document.translations[locale].title,
    description: document.translations[locale].description,
    href: docsHref(product.slug, product.latestVersion, document.slug, locale),
    type: "docs" as const,
    product: product.slug,
    surface: product.slug === "kit" ? "cli" as const : "api" as const,
    version: product.latestVersion,
    locale,
    breadcrumb: `${product.navName} / v${product.latestVersion}`
  })))),
  ...publicRfcs.flatMap((rfc) => (["en", "pt-BR"] as Locale[]).flatMap((locale) => {
    const translation = rfc.translations[locale];
    return translation ? [{ id: `rfc:${rfc.slug}:${locale}`, title: `${rfc.number}: ${translation.title}`, description: translation.abstract, href: `${locale === "pt-BR" ? "/pt-BR" : ""}/rfcs/${rfc.slug}`, type: "rfc" as const, product: "rfcs", surface: "rfc" as const, locale, breadcrumb: `RFCs / ${rfc.status}` }] : [];
  }))
];

export const searchPublic = (query: string, scope: SearchScope, locale: Locale) => searchCatalog(searchEntries, query, scope, locale);
export type { SearchEntry, SearchScope } from "./search-query.ts";
