<script lang="ts">
  import type { Locale } from "$lib/content/products";
  let { fallback, archived, latestHref, locale = "en" } = $props<{ fallback: boolean; archived: boolean; latestHref: string; locale?: Locale }>();
  const latestVersion = $derived(latestHref.match(/\/(\d+\.\d+\.\d+)(?:\/|$)/)?.[1] ?? "");
</script>

{#if fallback}
  <aside class="document-notice fallback" role="status">
    <strong>{locale === "pt-BR" ? "Tradução indisponível" : "Translation unavailable"}</strong>
    <span>{locale === "pt-BR" ? "Esta página ainda não foi traduzida. Exibindo a fonte em inglês." : "This page is not translated yet. Showing the English source."}</span>
  </aside>
{/if}
{#if archived}
  <aside class="document-notice archived" role="status">
    <strong>{locale === "pt-BR" ? "Versão arquivada" : "Archived version"}</strong>
    <span>{locale === "pt-BR" ? "Este conteúdo não representa a versão estável atual." : "This content does not represent the current stable version."}</span>
    <a href={latestHref}>{locale === "pt-BR" ? "Abrir" : "Open"} v{latestVersion} →</a>
  </aside>
{/if}

<style>
  .document-notice{display:grid;grid-template-columns:auto 1fr auto;gap:8px 14px;align-items:center;margin:0 0 20px;padding:13px 15px;border:1px solid color-mix(in srgb,var(--amber) 32%,var(--border));border-radius:10px;background:color-mix(in srgb,var(--amber) 8%,var(--surface));font-size:13px}.document-notice strong{color:var(--text)}.document-notice span{color:var(--muted)}.document-notice a{color:var(--amber);text-decoration:none;white-space:nowrap}.archived{border-color:color-mix(in srgb,var(--info) 30%,var(--border));background:color-mix(in srgb,var(--info) 7%,var(--surface))}.archived a{color:var(--info)}@media(max-width:600px){.document-notice{grid-template-columns:1fr}.document-notice a{margin-top:2px}}
</style>
