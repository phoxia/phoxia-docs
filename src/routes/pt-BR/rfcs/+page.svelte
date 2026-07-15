<script lang="ts">
  let { data } = $props();
  let query = $state("");
  let status = $state("all");
  const statuses = $derived([...new Set(data.rfcs.map((rfc) => rfc.status))]);
  const filtered = $derived(data.rfcs.filter((rfc) => { const translation = rfc.translations["pt-BR"] ?? rfc.translations.en; return (status === "all" || rfc.status === status) && `${rfc.number} ${translation.title} ${translation.abstract}`.toLowerCase().includes(query.toLowerCase()); }));
</script>

<svelte:head><title>Phoxia • RFCs</title><meta name="description" content="Decisões públicas de arquitetura e governança do ecossistema Phoxia." /></svelte:head>
<main id="main-content">
  <a class="back" href="/pt-BR">← Voltar para a documentação</a>
  <p class="eyebrow">Registros públicos de decisão</p><h1>Solicitações de Comentários</h1><p class="lead">Propostas e decisões revisadas que definem contratos, arquitetura e governança compartilhados da Phoxia.</p>
  <div class="controls"><label><span>Filtrar RFCs</span><input type="search" bind:value={query} placeholder="Buscar RFCs publicadas" /></label><label><span>Status</span><select bind:value={status}><option value="all">Todos os status</option>{#each statuses as item}<option value={item}>{item}</option>{/each}</select></label></div>
  {#if filtered.length}<div class="rfc-list">{#each filtered as rfc}{@const translation = rfc.translations["pt-BR"] ?? rfc.translations.en}<a href={`/pt-BR/rfcs/${rfc.slug}`}><span>{rfc.number}</span><strong>{translation.title}</strong><p>{translation.abstract}</p><small>{rfc.status} · {rfc.updated}</small></a>{/each}</div>{:else}<section class="empty"><strong>Nenhuma RFC pública foi publicada ainda.</strong><p>Registros aprovados aparecerão aqui com fonte pública, status e relacionamentos.</p></section>{/if}
</main>

<style>
  main{max-width:1040px;margin:auto;padding:clamp(48px,8vw,88px) clamp(20px,5vw,56px) 90px}.back{display:inline-flex;align-items:center;min-height:44px;color:var(--muted);text-decoration:none;font-size:13px}.eyebrow{margin-top:24px;color:var(--amber);text-transform:uppercase;letter-spacing:.08em;font:11px "JetBrains Mono",monospace}h1{margin:10px 0 14px;font-size:clamp(38px,6vw,58px);letter-spacing:-.03em}.lead{max-width:720px;color:var(--muted);font-size:17px}.controls{display:grid;grid-template-columns:1fr 190px;gap:10px;align-items:end;margin:34px 0 24px}.controls label{display:grid;gap:6px}.controls span{color:var(--muted);font:10px "JetBrains Mono",monospace}.controls input,.controls select{box-sizing:border-box;min-height:44px;padding:10px 12px;border:1px solid var(--border);border-radius:9px;background:var(--surface);color:var(--text)}.rfc-list{display:grid;gap:10px}.rfc-list a{display:grid;grid-template-columns:100px 1fr auto;gap:6px 14px;padding:17px;color:var(--text);text-decoration:none;border:1px solid var(--border);border-radius:11px;background:var(--surface)}.rfc-list a>span,.rfc-list small{font:10px "JetBrains Mono",monospace;color:var(--muted)}.rfc-list p{grid-column:2/4;margin:0;color:var(--muted)}.empty{padding:32px;border:1px dashed var(--border-strong);border-radius:14px;background:var(--surface);text-align:center}.empty p{margin:8px 0 0;color:var(--muted)}@media(max-width:700px){.controls{grid-template-columns:1fr}.rfc-list a{grid-template-columns:1fr}.rfc-list p{grid-column:1}}
</style>
