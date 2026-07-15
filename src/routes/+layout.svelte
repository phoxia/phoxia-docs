<script lang="ts">
  import appleTouchIcon from "@phoxia/lux/assets/favicon/apple-touch-icon.png?url";
  import favicon from "@phoxia/lux/assets/favicon/favicon.svg?url";
  import manifest from "@phoxia/lux/manifest.webmanifest?url";
  import "../app.css";
  import Header from "$lib/components/Header.svelte";
  import SearchDialog from "$lib/components/SearchDialog.svelte";
  import { onMount } from "svelte";
  let { children, data } = $props();
  onMount(() => {
    const rememberQuickStartOrigin = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="/quick-start"]');
      if (!link || new URL(link.href).origin !== location.origin) return;
      try { sessionStorage.setItem("phoxia-docs-quickstart-return", `${location.pathname}${location.search}${location.hash}`); } catch {}
    };
    document.addEventListener("click", rememberQuickStartOrigin);
    return () => document.removeEventListener("click", rememberQuickStartOrigin);
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <link rel="manifest" href={manifest} />
  <link rel="apple-touch-icon" href={appleTouchIcon} />
  <meta name="theme-color" content="#080914" />
</svelte:head>

<Header />
{@render children()}
<SearchDialog entries={data.searchEntries} />
