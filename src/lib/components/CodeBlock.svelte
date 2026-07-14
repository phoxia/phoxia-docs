<script lang="ts">
  import { onMount } from "svelte";
  let { root }: { root: HTMLElement | undefined } = $props();
  onMount(() => { const copy = async (event: Event) => { const button = (event.target as Element).closest<HTMLButtonElement>(".copy-code"); if (!button) return; await navigator.clipboard.writeText(button.dataset.code ?? ""); button.textContent = "Copied"; setTimeout(() => button.textContent = "Copy", 1500); }; root?.addEventListener("click", copy); return () => root?.removeEventListener("click", copy); });
</script>
