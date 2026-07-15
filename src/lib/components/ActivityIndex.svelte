<script lang="ts">
  import { docsHref, products, type Locale } from "$lib/content/products";
  import type { PublicRfc } from "$lib/content/rfcs";
  let { locale: requestedLocale = "en", rfcs: requestedRfcs = [] } = $props<{ locale?: Locale; rfcs?: PublicRfc[] }>();
  const locale: Locale = $derived(requestedLocale);
  const rfcs: PublicRfc[] = $derived(requestedRfcs);
  const pt = $derived(locale === "pt-BR");
  type ActivityKind = "release" | "rfc";
  let query = $state("");
  let kind = $state<"all" | ActivityKind>("all");
  const activity = $derived([
    ...products.flatMap((product) => product.versions.map((release) => ({
      kind: "release" as const,
      date: release.date,
      href: docsHref(product.slug, release.version, "", locale),
      title: `${product.navName} v${release.version}`,
      description: release.version === product.latestVersion ? (pt ? "Versão estável atual" : "Current stable release") : (pt ? "Documentação arquivada" : "Archived documentation")
    }))),
    ...rfcs.map((rfc: PublicRfc) => {
      const translation = rfc.translations[locale] ?? rfc.translations.en;
      return { kind: "rfc" as const, date: rfc.updated, href: `${pt ? "/pt-BR" : ""}/rfcs/${rfc.slug}`, title: `${rfc.number} · ${translation.title}`, description: translation.abstract };
    })
  ].sort((a,b) => b.date.localeCompare(a.date) || b.title.localeCompare(a.title)));
  const filtered = $derived(activity.filter((item) => (kind === "all" || item.kind === kind) && `${item.kind} ${item.title} ${item.description} ${item.date}`.toLowerCase().includes(query.trim().toLowerCase())));
</script>

<svelte:head><title>Phoxia • {pt ? "Atividade recente" : "Recent activity"}</title><meta name="description" content={pt ? "Histórico público recente da documentação dos produtos Phoxia." : "Recent public documentation history across Phoxia products."} /></svelte:head>
<main id="main-content">
  <a class="back" href={pt ? "/pt-BR" : "/"}>← {pt ? "Voltar para a documentação" : "Back to Docs"}</a>
  <p class="eyebrow">{pt ? "Histórico da documentação" : "Documentation history"}</p>
  <h1>{pt ? "Atividade recente" : "Recent activity"}</h1>
  <p class="lead">{pt ? "Releases e RFCs públicas, ordenadas do mais recente para o mais antigo." : "Public releases and RFCs, ordered from newest to oldest."}</p>
  <div class="controls"><label><span>{pt ? "Buscar atividade" : "Search activity"}</span><input type="search" bind:value={query} placeholder={pt ? "Buscar no histórico" : "Search history"} /></label><label><span>{pt ? "Tipo" : "Type"}</span><select bind:value={kind}><option value="all">{pt ? "Toda atividade" : "All activity"}</option><option value="release">Releases</option><option value="rfc">RFCs</option></select></label></div>
  {#if filtered.length}<div class="activity-list">{#each filtered as item}<a class="activity-item" href={item.href}><div><strong>{item.title}</strong><p>{item.description}</p></div><span class="type-badge">{item.kind}</span><time datetime={item.date}>{item.date}</time></a>{/each}</div>{:else}<section class="empty"><strong>{pt ? "Nenhuma atividade corresponde a estes filtros." : "No activity matches these filters."}</strong></section>{/if}
</main>

<style>
  main{max-width:1040px;margin:auto;padding:clamp(48px,8vw,88px) clamp(20px,5vw,56px) 90px}.back{display:inline-flex;align-items:center;min-height:44px;color:var(--muted);text-decoration:none;font-size:13px}.eyebrow{margin-top:24px;color:var(--amber);text-transform:uppercase;letter-spacing:.08em;font:11px "JetBrains Mono",monospace}h1{margin:10px 0 14px;font-size:clamp(38px,6vw,58px);letter-spacing:-.03em}.lead{max-width:720px;color:var(--muted);font-size:17px}.controls{display:grid;grid-template-columns:1fr 190px;gap:10px;align-items:end;margin:34px 0 24px}.controls label{display:grid;gap:6px}.controls label>span{color:var(--muted);font:10px "JetBrains Mono",monospace}.controls input,.controls select{box-sizing:border-box;min-height:44px;padding:10px 12px;border:1px solid var(--border);border-radius:9px;background:var(--surface);color:var(--text)}.activity-list{display:grid;gap:10px}.activity-item{display:grid;grid-template-columns:1fr auto;gap:6px 14px;padding:17px;color:var(--text);text-decoration:none;border:1px solid var(--border);border-radius:11px;background:var(--surface)}.activity-item:hover{border-color:var(--border-strong)}.activity-item div{min-width:0}.activity-item strong{display:block}.activity-item p{margin:6px 0 0;color:var(--muted);font-size:13px}.type-badge{align-self:start;color:var(--amber);font:10px "JetBrains Mono",monospace;border:1px solid color-mix(in srgb,var(--amber) 35%,var(--border));border-radius:999px;padding:3px 7px}.activity-item time{grid-column:1/3;color:var(--muted);font:10px "JetBrains Mono",monospace}.empty{padding:32px;border:1px dashed var(--border-strong);border-radius:14px;background:var(--surface);text-align:center}@media(max-width:700px){.controls{grid-template-columns:1fr}}
</style>
