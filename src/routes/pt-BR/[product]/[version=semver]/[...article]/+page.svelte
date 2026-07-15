<script lang="ts">
  import ArticlePage from "$lib/components/ArticlePage.svelte";
  import QuickStart from "$lib/components/QuickStart.svelte";
  let { data } = $props();
</script>
{#if data.article.kind === "quickstart"}<QuickStart locale="pt-BR" />{:else}<ArticlePage {data} locale="pt-BR" />{/if}
