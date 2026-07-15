<script lang="ts">
  import { docsHref, products, type Locale } from "$lib/content/products";
  let { locale = "en" } = $props<{ locale?: Locale }>();
  const pt = $derived(locale === "pt-BR");
  const activity = $derived(products.flatMap((product) => product.versions.map((release) => ({ product, release }))).sort((a,b) => b.release.date.localeCompare(a.release.date) || b.release.version.localeCompare(a.release.version)));
</script>

<svelte:head><title>Phoxia • {pt ? "Atividade recente" : "Recent activity"}</title><meta name="description" content={pt ? "Histórico público recente da documentação dos produtos Phoxia." : "Recent public documentation history across Phoxia products."} /></svelte:head>
<main id="main-content">
  <a class="back" href={pt ? "/pt-BR" : "/"}>← {pt ? "Voltar para a documentação" : "Back to Docs"}</a>
  <p class="eyebrow">{pt ? "Histórico da documentação" : "Documentation history"}</p>
  <h1>{pt ? "Atividade recente" : "Recent activity"}</h1>
  <p class="lead">{pt ? "Releases documentados, ordenados do mais recente para o mais antigo." : "Documented releases, ordered from newest to oldest."}</p>
  <div class="activity-list">{#each activity as item}<a class="activity-item" href={docsHref(item.product.slug,item.release.version,"",locale)}><span>{pt ? "release" : "release"}</span><strong>{item.product.navName} v{item.release.version}</strong><time datetime={item.release.date}>{item.release.date}</time><p>{item.release.version === item.product.latestVersion ? (pt ? "Versão estável atual" : "Current stable release") : (pt ? "Documentação arquivada" : "Archived documentation")}</p></a>{/each}</div>
</main>

<style>
  main{max-width:1040px;margin:auto;padding:clamp(48px,8vw,88px) clamp(20px,5vw,56px) 90px}.back{display:inline-flex;align-items:center;min-height:44px;color:var(--muted);text-decoration:none;font-size:13px}.eyebrow{margin-top:24px;color:var(--amber);text-transform:uppercase;letter-spacing:.08em;font:11px "JetBrains Mono",monospace}h1{margin:10px 0 14px;font-size:clamp(38px,6vw,58px);letter-spacing:-.03em}.lead{max-width:720px;margin-bottom:34px;color:var(--muted);font-size:17px}.activity-list{display:grid;gap:10px}.activity-item{display:grid;grid-template-columns:90px 1fr auto;gap:6px 14px;padding:17px;color:var(--text);text-decoration:none;border:1px solid var(--border);border-radius:11px;background:var(--surface)}.activity-item:hover{border-color:var(--border-strong)}.activity-item>span,.activity-item time{color:var(--muted);font:10px "JetBrains Mono",monospace}.activity-item p{grid-column:2/4;margin:0;color:var(--muted);font-size:13px}@media(max-width:700px){.activity-item{grid-template-columns:1fr}.activity-item p{grid-column:1}}
</style>
