<script lang="ts">
  import luxThinking from "@phoxia/lux/assets/lux/lux-thinking.svg?url";
  import { page } from "$app/state";
  const pt = $derived(page.url.pathname === "/pt-BR" || page.url.pathname.startsWith("/pt-BR/"));
</script>
<svelte:head><title>Phoxia • {pt ? "Página não encontrada" : "Page not found"}</title></svelte:head>
<main id="main-content"><img src={luxThinking} alt="Lux" /><p>404</p><h1>{pt ? "Página não encontrada" : "Page not found"}</h1><span>{pt ? "O caminho que você abriu não existe ou foi movido." : "The path you opened does not exist or has moved."}</span><a href={pt ? "/pt-BR" : "/"}>{pt ? "Voltar para o início" : "Back to home"}</a></main>
<style>main{min-height:calc(100vh - 60px);display:grid;place-content:center;justify-items:center;text-align:center;padding:30px}img{width:76px;margin-bottom:12px}p{margin:0;color:var(--amber);font:12px "JetBrains Mono",monospace}h1{font-size:clamp(36px,6vw,58px);margin:10px 0}span{color:var(--muted)}a{margin-top:24px;padding:11px 17px;color:var(--bg);background:var(--text);border-radius:10px;text-decoration:none;font-weight:650}</style>
