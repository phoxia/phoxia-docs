import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { error } from "@sveltejs/kit";
import { renderDocumentMarkdown } from "$lib/content/article";
import { getPublicRfc, publicRfcs } from "$lib/content/rfcs";

export const entries = () => publicRfcs.map(({ slug: rfc }) => ({ rfc }));
export function load({ params }) {
  const rfc = getPublicRfc(params.rfc) ?? error(404, "Public RFC not found");
  const translation = rfc.translations["pt-BR"] ?? rfc.translations.en;
  const markdown = readFileSync(resolve(translation.source), "utf8");
  return { rfc, translation, locale: "pt-BR" as const, fallback: !rfc.translations["pt-BR"], ...renderDocumentMarkdown(markdown), readMinutes: Math.max(1, Math.ceil((markdown.match(/\S+/g)?.length ?? 0) / 220)), sourceUrl: `https://github.com/phoxia/phoxia-docs/blob/main/${translation.source}`, related: rfc.related.map(getPublicRfc).filter((item) => item !== undefined) };
}
