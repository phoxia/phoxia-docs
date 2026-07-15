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
    <h2>{copy.browse}</h2><div class="browse">{#each documents as document}<a href={docsHref(product.slug, release.version, document.slug, locale)}><strong>{document.translations[locale].title}</strong><span>{document.translations[locale].description}</span></a>{/each}</div>
  </main>
</div>

<style>
  .layout{display:grid;grid-template-columns:258px minmax(0,820px);max-width:1080px;margin:auto}.layout>aside{position:sticky;top:59px;align-self:start;max-height:calc(100vh - 59px);overflow:auto;border-right:1px solid var(--border)}main{min-width:0;padding:48px clamp(24px,6vw,72px) 90px}.crumb{color:var(--muted);font:12px "JetBrains Mono",monospace;margin:0 0 16px}h1{font-size:clamp(36px,5vw,52px);line-height:1.06;letter-spacing:-.026em;margin:0 0 14px}.lead{color:var(--muted);font-size:17px;margin:0 0 30px}.path{background:var(--surface);border:1px solid var(--border-strong);border-radius:16px;padding:22px;margin-bottom:34px}.path header{display:flex;justify-content:space-between;align-items:center}.path h2{margin:0;font-size:16px}.path header span{color:var(--muted);font:11px "JetBrains Mono",monospace}ol{list-style:none;margin:16px 0 0;padding:0}li a{display:flex;align-items:center;gap:14px;color:var(--text);text-decoration:none;padding:9px 10px;border-radius:10px}li a:hover{background:var(--surface2)}li b{display:grid;place-items:center;width:27px;height:27px;border:2px solid var(--amber);border-radius:50%;color:var(--amber);font:600 12px "JetBrains Mono",monospace}li i{margin-left:auto;color:var(--muted)}main>h2{font-size:16px}.browse{display:grid;grid-template-columns:1fr 1fr;gap:12px}.browse a{display:flex;flex-direction:column;gap:5px;padding:15px;color:var(--text);text-decoration:none;background:var(--surface);border:1px solid var(--border);border-radius:12px}.browse a:hover{border-color:var(--border-strong)}.browse strong{font-size:14px}.browse span{color:var(--muted);font-size:12.5px}@media(max-width:720px){.layout{display:block}.layout>aside{position:static;max-height:none;border-right:0;border-bottom:1px solid var(--border)}.browse{grid-template-columns:1fr}main{padding-top:32px}}
  .mobile-nav{display:none}@media(max-width:720px){.mobile-nav{display:block;padding:12px 20px;border-bottom:1px solid var(--border)}.layout>aside{display:none}}
</style>
