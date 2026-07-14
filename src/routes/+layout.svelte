<script lang="ts">
  import { phoxiaManifest } from "@phoxia/lux";
  import "../app.css";
  import Footer from "$lib/components/Footer.svelte";
  import Header from "$lib/components/Header.svelte";
  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={phoxiaManifest.favicon.href} />
  <link rel="manifest" href={phoxiaManifest.manifest.href} />
  <link rel="apple-touch-icon" href={phoxiaManifest.appleTouchIcon.href} />
  <meta name="theme-color" content={phoxiaManifest.themeColor} />
</svelte:head>

<Header />
{@render children()}
<Footer />
