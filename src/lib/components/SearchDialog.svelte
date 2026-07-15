<script lang="ts">
  import { page } from "$app/state";
  import { searchCatalog, type SearchEntry, type SearchScope } from "$lib/content/search-query";
  import type { Locale } from "$lib/content/products";
  import { onMount, tick } from "svelte";
  let { entries } = $props<{ entries: SearchEntry[] }>();
  let dialog: HTMLDialogElement;
  let input = $state<HTMLInputElement>();
  let opener: HTMLElement | null = null;
  let visible = $state(false);
  let ready = $state(false);
  let query = $state("");
  let scope = $state<SearchScope>("all");
  let active = $state(-1);
  const locale: Locale = $derived(page.url.pathname.startsWith("/pt-BR") ? "pt-BR" : "en");
  const segments = $derived(page.url.pathname.replace(/^\/pt-BR(?=\/|$)/, "").split("/").filter(Boolean));
  const currentProduct = $derived(["kit", "auditlog"].includes(segments[0]) ? segments[0] : "");
  const results = $derived(searchCatalog(entries, query, scope, locale).slice(0, 8));

  async function openSearch(trigger: HTMLElement | null = null) {
    opener = trigger ?? document.activeElement as HTMLElement;
    query = ""; scope = "all"; active = -1;
    visible = true;
    await tick();
    if (!dialog.open) dialog.showModal();
    input?.focus();
  }
  function chooseScope(value: SearchScope) { scope = value; active = -1; input?.focus(); }
  function navigateActive() { const result = results[active]; if (result) location.assign(result.href); }
  function handleKeys(event: KeyboardEvent) {
    if (event.key === "ArrowDown") { event.preventDefault(); active = Math.min(active + 1, results.length - 1); }
    else if (event.key === "ArrowUp") { event.preventDefault(); active = Math.max(active - 1, 0); }
    else if (event.key === "Enter" && active >= 0) { event.preventDefault(); navigateActive(); }
  }

  onMount(() => {
    const keydown = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openSearch(); } };
    const click = (event: MouseEvent) => { const trigger = (event.target as Element).closest<HTMLElement>("[data-search-open]"); if (trigger) { event.preventDefault(); openSearch(trigger); } };
    document.addEventListener("keydown", keydown);
    document.addEventListener("click", click);
    ready = true;
    return () => { document.removeEventListener("keydown", keydown); document.removeEventListener("click", click); };
  });
</script>

<dialog bind:this={dialog} data-ready={ready} aria-label={locale === "pt-BR" ? "Buscar documentação" : "Search documentation"} onclose={() => { visible = false; opener?.focus(); }} onkeydown={handleKeys} onclick={(event) => { if (event.target === dialog) dialog.close(); }}>
  {#if visible}
  <div class="palette">
    <header><label><span aria-hidden="true">⌕</span><input bind:this={input} bind:value={query} oninput={() => active = -1} type="search" placeholder={locale === "pt-BR" ? "Buscar produtos, guias e RFCs" : "Search products, guides and RFCs"} aria-label={locale === "pt-BR" ? "Buscar documentação" : "Search documentation"} /></label><button type="button" aria-label={locale === "pt-BR" ? "Fechar busca" : "Close search"} onclick={() => dialog.close()}>Esc</button></header>
    <nav aria-label={locale === "pt-BR" ? "Escopo da busca" : "Search scope"}><button aria-pressed={scope === "all"} onclick={() => chooseScope("all")}>{locale === "pt-BR" ? "Tudo" : "All"}</button>{#if currentProduct}<button aria-pressed={scope === currentProduct} onclick={() => chooseScope(currentProduct)}>{currentProduct === "kit" ? "Kit" : "Auditlog"}</button>{/if}<button aria-pressed={scope === "rfcs"} onclick={() => chooseScope("rfcs")}>RFCs</button><button aria-pressed={scope === "cli"} onclick={() => chooseScope("cli")}>CLI</button><button aria-pressed={scope === "api"} onclick={() => chooseScope("api")}>API</button></nav>
    <div class="result-label">{query ? (locale === "pt-BR" ? "Resultados" : "Results") : (locale === "pt-BR" ? "Sugestões" : "Suggestions")}</div>
    {#if results.length}<div class="results" role="listbox">{#each results as result, index}<a href={result.href} role="option" aria-selected={active === index} class:active={active === index} onmouseenter={() => active = index}><span class="type">{result.type === "rfc" ? "RFC" : result.surface.toUpperCase()}</span><strong>{result.title}</strong><small>{result.breadcrumb}</small><p>{result.description}</p></a>{/each}</div>{:else}<div class="empty"><strong>{locale === "pt-BR" ? "Nenhum resultado" : "No results"}</strong><p>{locale === "pt-BR" ? "Tente outro termo ou escopo." : "Try another term or scope."}</p></div>{/if}
    <footer><span>↑↓ {locale === "pt-BR" ? "navegar" : "navigate"}</span><span>↵ {locale === "pt-BR" ? "abrir" : "open"}</span><span>Esc {locale === "pt-BR" ? "fechar" : "close"}</span></footer>
  </div>
  {/if}
</dialog>

<style>
  dialog{width:min(720px,calc(100vw - 32px));max-height:min(720px,calc(100dvh - 32px));padding:0;color:var(--text);background:var(--surface);border:1px solid var(--border-strong);border-radius:15px;box-shadow:var(--shadow)}dialog::backdrop{background:rgb(0 0 0/.62);backdrop-filter:blur(3px)}.palette{display:grid;min-width:0}header{display:flex;align-items:center;gap:12px;padding:12px;border-bottom:1px solid var(--border)}header label{display:flex;flex:1;align-items:center;gap:10px}header label>span{color:var(--amber);font-size:22px}input{width:100%;min-height:44px;padding:0;background:transparent;border:0;outline:0;color:var(--text);font-size:16px}header button,nav button{min-height:36px;padding:7px 10px;color:var(--muted);background:var(--bg);border:1px solid var(--border);border-radius:8px;cursor:pointer}nav{display:flex;gap:6px;overflow:auto;padding:10px 12px;border-bottom:1px solid var(--border)}nav button[aria-pressed="true"]{color:var(--text);border-color:var(--amber)}.result-label{padding:12px 15px 6px;color:var(--muted);font:10px "JetBrains Mono",monospace;text-transform:uppercase}.results{display:grid;gap:4px;overflow:auto;max-height:430px;padding:4px 8px 10px}.results a{display:grid;grid-template-columns:48px 1fr auto;gap:3px 10px;padding:11px;color:var(--text);text-decoration:none;border:1px solid transparent;border-radius:9px}.results a.active,.results a:hover{background:var(--surface2);border-color:var(--border)}.results .type{grid-row:1/3;align-self:center;color:var(--amber);font:9px "JetBrains Mono",monospace}.results strong{font-size:13.5px}.results small{color:var(--muted);font:9px "JetBrains Mono",monospace}.results p{grid-column:2/4;margin:0;color:var(--muted);font-size:12px}.empty{padding:42px 20px;text-align:center}.empty p{color:var(--muted)}footer{display:flex;gap:18px;padding:10px 14px;border-top:1px solid var(--border);color:var(--muted);font:9px "JetBrains Mono",monospace}@media(max-width:520px){dialog{width:calc(100vw - 16px);max-height:calc(100dvh - 16px)}.results a{grid-template-columns:42px 1fr}.results small{display:none}.results p{grid-column:2}.results{max-height:calc(100dvh - 245px)}footer{display:none}}
  header button,nav button{min-height:44px}
</style>
