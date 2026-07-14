<script lang="ts">
  import { articles } from "$lib/content/catalog";
  let { active, locale = "en" } = $props<{ active?: string; locale?: string }>();
  const base = $derived(locale === "pt-BR" ? "/pt-BR/kit" : "/kit");
</script>
<nav class="docs-nav" aria-label="Kit documentation">
  <div class="version"><i></i> Kit <strong>v1.0.0</strong></div>
  <p>Documentation</p>
  {#each articles as article}
    <a href={`${base}/${article.slug}`} aria-current={active === article.slug ? "page" : undefined}>{article.title}</a>
  {/each}
</nav>
<style>
  .docs-nav { padding: 24px 18px 40px; }
  .version { display:flex; gap:8px; align-items:center; padding-bottom:14px; border-bottom:1px solid var(--border); color:var(--muted); font:11px "JetBrains Mono",monospace; }
  .version i { width:6px; height:6px; border-radius:50%; background:var(--amber); } .version strong { color:var(--amber); }
  p { margin:20px 10px 8px; color:var(--muted); text-transform:uppercase; letter-spacing:.05em; font:11px "JetBrains Mono",monospace; }
  a { display:block; color:var(--muted); text-decoration:none; font-size:13px; padding:6px 10px; border-left:2px solid transparent; border-radius:0 7px 7px 0; }
  a:hover { color:var(--text); background:var(--surface2); } a[aria-current="page"] { color:var(--text); background:var(--surface2); border-color:var(--amber); }
</style>
