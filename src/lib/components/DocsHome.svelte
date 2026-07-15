<script lang="ts">
  import DocsNav from "./DocsNav.svelte";
  import DocsDrawer from "./DocsDrawer.svelte";
  import { docsHref, listDocuments, type Locale, type ProductDocs, type ProductVersion } from "$lib/content/products";
  let { product, release, locale: requestedLocale = "en" } = $props<{ product: ProductDocs; release: ProductVersion; locale?: Locale }>();
  const locale: Locale = $derived(requestedLocale);
  const documents = $derived(listDocuments(product.slug, release.version));
  const copy = $derived(locale === "pt-BR"
    ? { overview: "Visão geral", title: product.slug === "kit" ? "Desenvolva com contexto do projeto" : "Auditoria estruturada para serviços Axum", lead: product.slug === "kit" ? "O Phoxia Kit configura Claude Code e Codex com contexto específico do repositório, fluxos seguros, limites do projeto e verificação." : "O Phoxia Auditlog registra atividade HTTP e eventos explícitos em PostgreSQL sem um serviço externo.", begin: "Caminho inicial", browse: "Explore a documentação", steps: "etapas" }
    : { overview: "Overview", title: product.slug === "kit" ? "Build with project context" : "Structured auditing for Axum services", lead: product.slug === "kit" ? "Phoxia Kit configures Claude Code and Codex with repository-specific context, safe workflows, project boundaries and verification." : "Phoxia Auditlog records HTTP activity and explicit events in PostgreSQL without an external service.", begin: "Beginner path", browse: "Browse the documentation", steps: "steps" });
  const beginner = $derived(documents.filter((item) => item.group === "start").slice(0, 7));
</script>

<svelte:head><title>Phoxia • {product.navName}</title><meta name="description" content={copy.lead} /></svelte:head>
<div class="mobile-nav"><DocsDrawer {product} version={release.version} {locale} /></div>
<div class="layout">
  <aside><DocsNav {product} version={release.version} {locale} /></aside>
  <main id="main-content">
    <p class="crumb">{product.navName} / {copy.overview}</p>
    <h1>{copy.title}</h1><p class="lead">{copy.lead}</p>
    <section class="path"><header><h2>{copy.begin}</h2><span>{beginner.length} {copy.steps}</span></header><ol>{#each beginner as document, index}<li><a href={docsHref(product.slug, release.version, document.slug, locale)}><b>{index + 1}</b><span>{document.translations[locale].title}</span><i>→</i></a></li>{/each}</ol></section>
    <h2>{copy.browse}</h2><div class="browse">{#each product.groups as group}{@const items = documents.filter((document) => document.group === group.id)}{#if items.length}<section class="section-summary" style={`--group:${group.color}`}><header><div><h3>{group.translations[locale].label}</h3><p>{group.translations[locale].summary}</p></div><span>{items.length} {locale === "pt-BR" ? "artigos" : "articles"}</span></header><div>{#each items as document}<a href={docsHref(product.slug, release.version, document.slug, locale)}><strong>{document.translations[locale].title}</strong><span>{document.translations[locale].description}</span></a>{/each}</div></section>{/if}{/each}</div>
  </main>
</div>

<style>
  .layout{display:grid;grid-template-columns:258px minmax(0,820px);max-width:1080px;margin:auto}.layout>aside{position:sticky;top:59px;align-self:start;max-height:calc(100vh - 59px);overflow:auto;border-right:1px solid var(--border)}main{min-width:0;padding:48px clamp(24px,6vw,72px) 90px}.crumb{color:var(--muted);font:12px "JetBrains Mono",monospace;margin:0 0 16px}h1{font-size:clamp(36px,5vw,52px);line-height:1.06;letter-spacing:-.026em;margin:0 0 14px}.lead{color:var(--muted);font-size:17px;margin:0 0 30px}.path{background:var(--surface);border:1px solid var(--border-strong);border-radius:16px;padding:22px;margin-bottom:34px}.path header{display:flex;justify-content:space-between;align-items:center}.path h2{margin:0;font-size:16px}.path header span{color:var(--muted);font:11px "JetBrains Mono",monospace}ol{list-style:none;margin:16px 0 0;padding:0}li a{display:flex;align-items:center;gap:14px;color:var(--text);text-decoration:none;padding:9px 10px;border-radius:10px}li a:hover{background:var(--surface2)}li b{display:grid;place-items:center;width:27px;height:27px;border:2px solid var(--amber);border-radius:50%;color:var(--amber);font:600 12px "JetBrains Mono",monospace}li i{margin-left:auto;color:var(--muted)}main>h2{font-size:16px}.browse{display:grid;gap:14px}.section-summary{overflow:hidden;border:1px solid var(--border);border-top:3px solid var(--group);border-radius:12px;background:var(--surface)}.section-summary>header{display:flex;justify-content:space-between;gap:18px;padding:16px 18px;border-bottom:1px solid var(--border)}.section-summary h3{margin:0 0 4px;font-size:15px}.section-summary p{margin:0;color:var(--muted);font-size:12.5px}.section-summary>header>span{color:var(--muted);font:10px "JetBrains Mono",monospace;white-space:nowrap}.section-summary>div{display:grid;grid-template-columns:1fr 1fr}.section-summary a{display:flex;flex-direction:column;gap:4px;padding:13px 17px;color:var(--text);text-decoration:none;border-bottom:1px solid var(--border)}.section-summary a:nth-child(odd){border-right:1px solid var(--border)}.section-summary a:hover{background:var(--surface2)}.section-summary strong{font-size:13.5px}.section-summary a span{color:var(--muted);font-size:12px}@media(max-width:720px){.layout{display:block}.layout>aside{position:static;max-height:none;border-right:0;border-bottom:1px solid var(--border)}.section-summary>div{grid-template-columns:1fr}.section-summary a:nth-child(odd){border-right:0}main{padding-top:32px}}
  .mobile-nav{display:none}@media(max-width:720px){.mobile-nav{display:block;padding:12px 20px;border-bottom:1px solid var(--border)}.layout>aside{display:none}}
</style>
