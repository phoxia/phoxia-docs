<script lang="ts">
  import luxThinking from "@phoxia/lux/assets/lux/lux-thinking.svg?url";
  let { locale = "en" }: { locale?: "en" | "pt-BR" } = $props();
  const pt = $derived(locale === "pt-BR");
</script>

<svelte:head><title>Phoxia • RFCs</title><meta name="description" content="Phoxia RFC documentation is coming soon." /></svelte:head>
<main id="main-content" class="coming-soon">
  <img src={luxThinking} alt="Lux, thinking" />
  <p class="eyebrow">{pt ? "Biblioteca de RFCs" : "RFC library"}</p>
  <h1>{pt ? "Em breve" : "Coming soon"}</h1>
  <p>{pt ? "A documentação pública de RFCs será publicada aqui quando estiver pronta para a comunidade." : "Public RFC documentation will appear here when it is ready for the community."}</p>
  <a href={pt ? "/pt-BR/kit" : "/kit"}>{pt ? "Explorar a documentação do Kit" : "Explore Kit documentation"}</a>
</main>

<style>
  .coming-soon{min-height:calc(100vh - 65px);display:grid;place-content:center;justify-items:center;text-align:center;padding:48px 24px}.coming-soon img{width:92px;margin-bottom:18px}.eyebrow{color:var(--amber);font:12px "JetBrains Mono",monospace;text-transform:uppercase;letter-spacing:.08em}.coming-soon h1{font-size:clamp(42px,8vw,72px);letter-spacing:-.04em;margin:8px 0}.coming-soon>p:last-of-type{max-width:570px;color:var(--muted);line-height:1.7}.coming-soon a{min-height:44px;display:inline-flex;align-items:center;margin-top:14px;padding:0 18px;border:1px solid var(--border-strong);border-radius:10px;color:var(--text);text-decoration:none;background:var(--surface)}
</style>
