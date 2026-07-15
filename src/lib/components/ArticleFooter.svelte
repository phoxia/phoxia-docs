<script lang="ts">
  import type { Locale } from "$lib/content/products";
  let { title, sourceUrl, locale = "en" } = $props<{ title: string; sourceUrl: string; locale?: Locale }>();
  let copyState = $state<"idle" | "copied" | "failed">("idle");
  const issueHref = $derived(`https://github.com/phoxia/phoxia-docs/issues/new?title=${encodeURIComponent(`Docs: ${title}`)}&body=${encodeURIComponent(`Documentation page: ${sourceUrl}`)}`);

  async function copyPermanentLink() {
    try {
      await navigator.clipboard.writeText(location.href);
      copyState = "copied";
    } catch {
      copyState = "failed";
    }
  }
</script>

<footer class="article-footer">
  <div>
    <strong>{locale === "pt-BR" ? "Ajude a melhorar esta página" : "Help improve this page"}</strong>
    <p>{locale === "pt-BR" ? "A fonte e o acompanhamento de problemas são públicos." : "The source and issue tracking are public."}</p>
  </div>
  <nav aria-label={locale === "pt-BR" ? "Ações do artigo" : "Article actions"}>
    <a href={sourceUrl} rel="noreferrer">{locale === "pt-BR" ? "Ver fonte" : "View source"}</a>
    <a href={issueHref} rel="noreferrer">{locale === "pt-BR" ? "Reportar problema" : "Report issue"}</a>
    <button type="button" onclick={copyPermanentLink}>{locale === "pt-BR" ? "Copiar link permanente" : "Copy permanent link"}</button>
  </nav>
  {#if copyState !== "idle"}<p class="copy-status" role="status" aria-live="polite">{copyState === "copied" ? (locale === "pt-BR" ? "Link copiado." : "Link copied.") : (locale === "pt-BR" ? "Não foi possível copiar o link." : "Could not copy the link.")}</p>{/if}
</footer>

<style>
  .article-footer{display:grid;gap:14px;margin-top:48px;padding:22px;border:1px solid var(--border);border-radius:12px;background:var(--surface)}strong{font-size:14px}p{margin:4px 0 0;color:var(--muted);font-size:13px}nav{display:flex;flex-wrap:wrap;gap:8px}a,button{min-height:36px;padding:8px 11px;border:1px solid var(--border);border-radius:8px;background:var(--bg);color:var(--text);font:12px "JetBrains Mono",monospace;text-decoration:none;cursor:pointer}a:hover,button:hover{border-color:var(--border-strong)}.copy-status{margin:0}
</style>
