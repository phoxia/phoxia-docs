<script lang="ts">
  import DocsNav from "./DocsNav.svelte";
  import type { Locale, ProductDocs } from "$lib/content/products";
  let { product, version, active = "", locale = "en" } = $props<{ product: ProductDocs; version: string; active?: string; locale?: Locale }>();
  let dialog: HTMLDialogElement;
  let opener: HTMLButtonElement;
</script>

<button bind:this={opener} class="open-drawer" aria-label={locale === "pt-BR" ? "Abrir navegação da documentação" : "Open documentation navigation"} onclick={() => dialog.showModal()}><span>{product.navName} · <strong>v{version}</strong></span><b aria-hidden="true">☰</b></button>
<dialog bind:this={dialog} aria-label={locale === "pt-BR" ? "Navegação da documentação" : "Documentation navigation"} onclose={() => opener.focus()} onclick={(event) => { if ((event.target as Element).closest("a")) dialog.close(); }}><header><span>{locale === "pt-BR" ? "Documentação" : "Documentation"}</span><div><button data-search-open aria-label={locale === "pt-BR" ? "Buscar documentação" : "Search documentation"} onclick={() => dialog.close()}>⌕</button><button aria-label={locale === "pt-BR" ? "Fechar navegação da documentação" : "Close documentation navigation"} onclick={() => dialog.close()}>×</button></div></header><DocsNav {product} {version} {active} {locale} /></dialog>

<style>
  .open-drawer,dialog{display:none}.open-drawer{width:100%;min-height:44px;align-items:center;justify-content:space-between;padding:9px 14px;color:var(--text);background:var(--surface);border:1px solid var(--border);border-radius:10px;font:12px "JetBrains Mono",monospace}.open-drawer strong{color:var(--amber)}dialog{inset:0 auto 0 0;width:min(88vw,330px);height:100dvh;max-height:none;margin:0;padding:0;color:var(--text);background:var(--bg);border:0;border-right:1px solid var(--border-strong)}dialog::backdrop{background:rgb(0 0 0/.54)}dialog header{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;min-height:59px;padding:8px 16px;background:var(--bg);border-bottom:1px solid var(--border);font-weight:650}dialog header>div{display:flex}dialog header button{display:grid;place-items:center;width:44px;height:44px;color:var(--text);background:transparent;border:0;border-radius:9px;font-size:25px;cursor:pointer}@media(max-width:720px){.open-drawer{display:flex}dialog[open]{display:block}}
</style>
