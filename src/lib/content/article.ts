import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { getDocument, getProduct, getVersion, type DocumentRevision, type Locale, type TranslationSource } from "./products.ts";

export interface Heading { id: string; label: string; level: number }
export interface LoadedArticle {
  article: DocumentRevision & TranslationSource;
  translation: TranslationSource;
  product: string;
  version: string;
  fallback: boolean;
  readMinutes: number;
  sourceUrl: string;
  updated: string;
  archived: boolean;
  html: string;
  headings: Heading[];
}

const escape = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const inline = (value: string) => escape(value)
  .replace(/`([^`]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(
    /\[([^\]]+)\]\(((?:https?:\/\/[^\s)]+|\/(?!\/)[^\s)]*|#[a-zA-Z0-9_-]+))\)/g,
    (_, label: string, href: string) => `<a href="${href}"${href.startsWith("http") ? ' rel="noreferrer"' : ""}>${label}</a>`
  );
const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function renderMarkdown(markdown: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const headingIds = new Map<string, number>();
  const lines = markdown.replaceAll("\r\n", "\n").split("\n");
  const out: string[] = [];
  let paragraph: string[] = [], list: "ul" | "ol" | null = null;
  const flush = () => { if (paragraph.length) out.push(`<p>${inline(paragraph.join(" "))}</p>`); paragraph = []; if (list) out.push(`</${list}>`); list = null; };

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    if (line.startsWith("```")) {
      flush();
      const fence = /^```([^\s]*)\s*(.*)$/.exec(line);
      const language = fence?.[1] ?? "";
      const suppliedLabel = fence?.[2]?.trim() ?? "";
      const label = suppliedLabel || (["bash", "sh", "shell", "powershell"].includes(language) ? "Terminal" : language === "diff" ? "Diff" : "Code");
      const kind = ["bash", "sh", "shell", "powershell"].includes(language) ? "terminal"
        : suppliedLabel.toLowerCase() === "output" ? "output"
        : language === "diff" ? "diff"
        : suppliedLabel.includes(".") ? "file"
        : "code";
      const code: string[] = [];
      while (++index < lines.length && !lines[index].startsWith("```")) code.push(lines[index]);
      const raw = code.join("\n");
      out.push(`<div class="code-block" data-kind="${kind}"><div class="code-header"><span>${escape(label)}</span><button type="button" class="copy-code" data-code="${escape(raw)}" aria-label="Copy code">Copy</button></div><pre><code${language ? ` class="language-${escape(language)}"` : ""}>${escape(raw)}</code></pre></div>`);
      continue;
    }
    const callout = /^>\s*\[!(NOTE|TIP|WARNING|COMPATIBILITY|MIGRATION|SECURITY|DANGER)\]\s*(.*)$/.exec(line);
    if (callout) {
      flush();
      const body = callout[2] ? [callout[2]] : [];
      while (index + 1 < lines.length) {
        const continuation = /^>\s?(.*)$/.exec(lines[index + 1]);
        if (!continuation) break;
        body.push(continuation[1]);
        index++;
      }
      out.push(`<aside class="callout ${callout[1].toLowerCase()}"><p>${inline(body.join(" "))}</p></aside>`);
      continue;
    }
    if (line.includes("|") && /^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*$/.test(lines[index + 1] ?? "")) {
      flush();
      const cells = (row: string) => row.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());
      const header = cells(line); index++;
      const rows: string[][] = [];
      while (index + 1 < lines.length && lines[index + 1].includes("|")) rows.push(cells(lines[++index]));
      out.push(`<div class="table-scroll" tabindex="0"><table><thead><tr>${header.map((cell) => `<th scope="col">${inline(cell)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${header.map((_, cell) => `<td>${inline(row[cell] ?? "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    const heading = /^(#{1,3})\s+(.+)$/.exec(line);
    if (heading) { flush(); const level = heading[1].length; const label = heading[2]; const base = slugify(label) || "section"; const count = (headingIds.get(base) ?? 0) + 1; headingIds.set(base, count); const id = count === 1 ? base : `${base}-${count}`; headings.push({ id, label, level }); out.push(`<h${level} id="${id}">${inline(label)}</h${level}>`); continue; }
    const item = /^(\s*)([-*]|\d+\.)\s+(.+)$/.exec(line);
    if (item) { if (paragraph.length) flush(); const next = item[2] === "-" || item[2] === "*" ? "ul" : "ol"; if (list !== next) { if (list) out.push(`</${list}>`); list = next; out.push(`<${list}>`); } out.push(`<li>${inline(item[3])}</li>`); continue; }
    if (!line.trim()) flush(); else paragraph.push(line.trim());
  }
  flush();
  return { html: out.join("\n"), headings };
}

export function renderDocumentMarkdown(markdown: string): { html: string; headings: Heading[] } {
  const rendered = renderMarkdown(markdown);
  if (rendered.html.startsWith("<h1")) rendered.html = rendered.html.replace(/^<h1 id="[^"]+">.*?<\/h1>\n?/, "");
  return rendered;
}

export function loadArticle(product: string, version: string, slug: string, locale: Locale): LoadedArticle | undefined;
export function loadArticle(slug: string, locale: Locale): LoadedArticle | undefined;
export function loadArticle(productOrSlug: string, versionOrLocale: string, selectedSlug?: string, selectedLocale?: Locale): LoadedArticle | undefined {
  const legacy = selectedSlug === undefined;
  const product = legacy ? "kit" : productOrSlug;
  const version = legacy ? getProduct("kit")!.latestVersion : versionOrLocale;
  const slug = legacy ? productOrSlug : selectedSlug;
  const locale = legacy ? versionOrLocale as Locale : selectedLocale!;
  const document = getDocument(product, version, slug);
  if (!document) return;
  const translation = document.translations[locale] ?? document.translations.en;
  const release = getVersion(product, version)!;
  const markdown = readFileSync(resolve(translation.source), "utf8");
  const rendered = document.kind === "quickstart" ? { html: "", headings: [] } : renderDocumentMarkdown(markdown);
  return {
    article: { ...document, ...translation }, translation, product, version,
    fallback: !document.translations[locale],
    readMinutes: Math.max(1, Math.ceil((markdown.match(/\S+/g)?.length ?? 0) / 220)),
    sourceUrl: `https://github.com/phoxia/phoxia-docs/blob/main/${translation.source}`,
    updated: release.date,
    archived: release.status === "archived",
    ...rendered
  };
}
