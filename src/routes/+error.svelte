<script lang="ts">
  import luxThinking from "@phoxia/lux/assets/lux/lux-thinking.svg?url";
  import { page } from "$app/state";
  const pt = $derived(page.url.pathname === "/pt-BR" || page.url.pathname.startsWith("/pt-BR/"));
</script>
<svelte:head><title>Phoxia • {pt ? "Página não encontrada" : "Page not found"}</title></svelte:head>
<main id="main-content"><img src={luxThinking} alt="Lux" /><p>404</p><h1>{pt ? "Página não encontrada" : "Page not found"}</h1><span>{pt ? "O caminho que você abriu não existe ou foi movido." : "The path you opened does not exist or has moved."}</span><div class="error-actions"><a href={pt ? "/pt-BR" : "/"}>{pt ? "Voltar para o início" : "Back to home"}</a><button type="button" data-search-open>{pt ? "Buscar documentação" : "Search documentation"}</button></div></main>
<style>main{min-height:calc(100vh - 60px);display:grid;place-content:center;justify-items:center;text-align:center;padding:30px}img{width:76px;margin-bottom:12px}p{margin:0;color:var(--amber);font:12px "JetBrains Mono",monospace}h1{font-size:clamp(36px,6vw,58px);margin:10px 0}span{color:var(--muted)}.error-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;margin-top:24px}.error-actions a,.error-actions button{min-height:44px;padding:11px 17px;border:1px solid var(--border-strong);border-radius:10px;font-weight:650;cursor:pointer}.error-actions a{color:var(--bg);background:var(--text);text-decoration:none}.error-actions button{color:var(--text);background:var(--surface)}</style>
