<script lang="ts">
  import { page } from "$app/state";
  import type { Heading } from "$lib/content/article";
  let { headings }: { headings: Heading[] } = $props();
  const visible = $derived(headings.filter((item) => item.level > 1));
  const pt = $derived(page.url.pathname === "/pt-BR" || page.url.pathname.startsWith("/pt-BR/"));
</script>
<nav aria-label={pt ? "Nesta página" : "On this page"}><strong>{pt ? "Nesta página" : "On this page"}</strong>{#each visible as heading}<a class:sub={heading.level === 3} href={`#${heading.id}`}>{heading.label}</a>{/each}</nav>
<style>nav{padding:28px 20px;font-size:13px}strong{display:block;color:var(--muted);font:11px "JetBrains Mono",monospace;text-transform:uppercase;letter-spacing:.05em;margin-bottom:12px}a{display:block;color:var(--muted);text-decoration:none;border-left:1px solid var(--border);padding:5px 0 5px 14px}a:hover{color:var(--text)}a.sub{padding-left:24px}</style>
