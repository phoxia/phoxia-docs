<script lang="ts">
  import { onMount } from "svelte";
  let { root }: { root: HTMLElement | undefined } = $props();
  let status = $state("");
  onMount(() => { const copy = async (event: Event) => { const button = (event.target as Element).closest<HTMLButtonElement>(".copy-code"); if (!button) return; const code = button.closest(".code-block")?.querySelector("code"); try { await navigator.clipboard.writeText(button.dataset.code ?? ""); button.textContent = "Copied"; status = "Code copied."; } catch { if (code) { const range = document.createRange(); range.selectNodeContents(code); getSelection()?.removeAllRanges(); getSelection()?.addRange(range); } button.textContent = "Code selected"; status = "Copy was blocked. Code selected. Press Ctrl+C or Command+C to copy it manually."; } setTimeout(() => { button.textContent = "Copy"; status = ""; }, 1500); }; root?.addEventListener("click", copy); return () => root?.removeEventListener("click", copy); });
</script>
{#if status}<p class="copy-status" role="status" aria-live="polite">{status}</p>{/if}
<style>.copy-status{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}</style>
