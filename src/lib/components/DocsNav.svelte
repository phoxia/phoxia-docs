<script lang="ts">
  import { docsHref, listDocuments, productHref, products, versionHref, type Locale, type ProductDocs } from "$lib/content/products";
  import { onMount } from "svelte";
  let { product, version, active = "", locale: requestedLocale = "en" } = $props<{ product: ProductDocs; version: string; active?: string; locale?: Locale }>();
  const locale: Locale = $derived(requestedLocale);
  const documents = $derived(listDocuments(product.slug, version));
  let productPicker: HTMLDetailsElement;
  let versionPicker: HTMLDetailsElement;

  function closePickers() {
    productPicker.open = false;
    versionPicker.open = false;
  }

  onMount(() => {
    const closeOutside = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent && event.key !== "Escape") return;
      if (event instanceof KeyboardEvent) closePickers();
      else for (const picker of [productPicker, versionPicker]) if (!picker.contains(event.target as Node)) picker.open = false;
    };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOutside);
    return () => {
      document.removeEventListener("click", closeOutside);
      document.removeEventListener("keydown", closeOutside);
    };
  });
</script>

<nav class="docs-nav" aria-label={locale === "pt-BR" ? `Documentação do ${product.navName}` : `${product.navName} documentation`}>
  <div class="context-selectors">
    <details bind:this={productPicker} class="context-picker product-picker">
      <summary aria-label={locale === "pt-BR" ? "Produto" : "Product"}><i></i><span>{product.navName}</span><b aria-hidden="true">⌄</b></summary>
      <div class="context-menu">
        {#each products as target}
          <a href={productHref(target.slug, locale)} aria-current={target.slug === product.slug ? "page" : undefined} onclick={closePickers}>{target.navName}</a>
        {/each}
      </div>
    </details>
    <details bind:this={versionPicker} class="context-picker version-picker">
      <summary aria-label={locale === "pt-BR" ? "Versão do produto" : "Product version"}><span>v{version}</span><b aria-hidden="true">⌄</b></summary>
      <div class="context-menu">
        {#each [...product.versions].reverse() as release}
          <a href={versionHref(product.slug, release.version, active, locale)} aria-label={`v${release.version}`} aria-current={release.version === version ? "page" : undefined} onclick={closePickers}>v{release.version}{#if release.version === product.latestVersion}<small>latest</small>{/if}</a>
        {/each}
      </div>
    </details>
  </div>
  {#each product.groups as group}
    {@const items = documents.filter((document) => document.group === group.id)}
    {#if items.length}
      <section style={`--group:${group.color}`}>
        <p>{group.translations[locale].label}</p>
        {#each items as document}
          <a class="article-link" href={docsHref(product.slug, version, document.slug, locale)} aria-current={active === document.slug ? "page" : undefined}>{document.translations[locale].title}</a>
        {/each}
      </section>
    {/if}
  {/each}
</nav>

<style>
  .docs-nav{padding:20px 16px 40px}.context-selectors{display:grid;gap:8px;margin-bottom:18px}.context-picker{position:relative}.context-picker summary{display:flex;min-height:44px;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--border);border-radius:10px;color:var(--muted);cursor:pointer;font:11px "JetBrains Mono",monospace;list-style:none}.context-picker summary::-webkit-details-marker{display:none}.context-picker summary i{width:6px;height:6px;border-radius:50%;background:var(--amber)}.context-picker summary span{color:var(--text)}.version-picker summary span{color:var(--amber)}.context-picker summary b{margin-left:auto}.context-menu{margin-top:6px;padding:6px;background:var(--surface);border:1px solid var(--border-strong);border-radius:10px;box-shadow:var(--shadow)}.context-menu a{display:flex;align-items:center;justify-content:space-between;border:0;border-radius:7px;padding:8px 9px}.context-menu a[aria-current="page"]{color:var(--text);background:var(--surface2)}.context-menu small{color:var(--success);font-size:9px}section+section{margin-top:15px}p{margin:0 10px 7px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;font:10px "JetBrains Mono",monospace}section p:before{content:"";display:inline-block;width:6px;height:6px;margin-right:7px;border-radius:50%;background:var(--group)}a{display:block;color:var(--muted);text-decoration:none;font-size:13px;padding:6px 10px;border-left:2px solid transparent;border-radius:0 7px 7px 0}a:hover{color:var(--text);background:var(--surface2)}.article-link[aria-current="page"]{color:var(--text);background:var(--surface2);border-color:var(--group)}
</style>
