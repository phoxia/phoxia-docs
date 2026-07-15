<script lang="ts">
  import Bot from "lucide-svelte/icons/bot";
  import Languages from "lucide-svelte/icons/languages";
  import ScrollText from "lucide-svelte/icons/scroll-text";
  import ShieldCheck from "lucide-svelte/icons/shield-check";
  import Tags from "lucide-svelte/icons/tags";
  import type { Locale } from "$lib/content/products";
  import { translations } from "$lib/i18n/translations";
  let { locale: requestedLocale = "en" } = $props<{ locale?: Locale }>();
  const locale: Locale = $derived(requestedLocale);
  const copy = $derived(translations[locale].gettingStarted);
  const prefix = $derived(locale === "pt-BR" ? "/pt-BR" : "");
</script>
<svelte:head><title>Phoxia • {copy.title}</title><meta name="description" content={copy.lead} /></svelte:head>
<main id="main-content"><a class="back" href={prefix || "/"}>← {locale === "pt-BR" ? "Voltar para a documentação" : "Back to Docs"}</a><p class="eyebrow">01 / Start</p><h1>{copy.title}</h1><p class="lead">{copy.lead}</p><h2>{copy.choose}</h2><div class="choices"><a href={`${prefix}/kit`}><Bot size={22} aria-hidden="true" /><strong>{copy.kitTitle}</strong><span>{copy.kitBody}</span><b>→</b></a><a href={`${prefix}/auditlog`}><ScrollText size={22} aria-hidden="true" /><strong>{copy.auditTitle}</strong><span>{copy.auditBody}</span><b>→</b></a></div><section><h2>{copy.principles}</h2><ul class="principles"><li><Tags size={18} aria-hidden="true" /><span>{copy.versioned}</span></li><li><Languages size={18} aria-hidden="true" /><span>{copy.localized}</span></li><li><ShieldCheck size={18} aria-hidden="true" /><span>{copy.evidence}</span></li></ul></section></main>
<style>main{max-width:900px;margin:auto;padding:clamp(48px,8vw,90px) 24px 90px}.back{display:inline-flex;align-items:center;min-height:44px;color:var(--muted);text-decoration:none;font-size:13px}.eyebrow{margin-top:24px;color:var(--amber);font:11px "JetBrains Mono",monospace}h1{font-size:clamp(38px,6vw,60px);line-height:1.03;letter-spacing:-.03em;margin:14px 0}.lead{max-width:720px;color:var(--muted);font-size:17px;margin-bottom:46px}h2{font-size:17px;margin:30px 0 15px}.choices{display:grid;grid-template-columns:1fr 1fr;gap:14px}.choices a{display:grid;grid-template-columns:auto 1fr auto;gap:7px 12px;padding:20px;color:var(--text);text-decoration:none;background:var(--surface);border:1px solid var(--border);border-radius:14px}.choices a:hover{border-color:var(--border-strong)}.choices :global(svg){grid-row:1/3;color:var(--amber)}.choices strong,.choices span{grid-column:2}.choices span,.principles{color:var(--muted);font-size:14px}.choices b{grid-row:1/3;grid-column:3;align-self:center;color:var(--amber)}section{margin-top:34px;padding:22px;background:var(--surface);border:1px solid var(--border);border-radius:14px}section h2{margin-top:0}.principles{display:grid;gap:10px;list-style:none;padding:0}.principles li{display:flex;align-items:center;gap:10px}.principles :global(svg){flex:none;color:var(--amber)}@media(max-width:650px){.choices{grid-template-columns:1fr}}</style>
