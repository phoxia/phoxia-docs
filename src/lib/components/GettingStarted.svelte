<script lang="ts">
  import type { Locale } from "$lib/content/products";
  import { translations } from "$lib/i18n/translations";
  let { locale: requestedLocale = "en" } = $props<{ locale?: Locale }>();
  const locale: Locale = $derived(requestedLocale);
  const copy = $derived(translations[locale].gettingStarted);
  const prefix = $derived(locale === "pt-BR" ? "/pt-BR" : "");
</script>
<svelte:head><title>Phoxia • {copy.title}</title><meta name="description" content={copy.lead} /></svelte:head>
<main id="main-content"><p class="eyebrow">01 / Start</p><h1>{copy.title}</h1><p class="lead">{copy.lead}</p><h2>{copy.choose}</h2><div class="choices"><a href={`${prefix}/kit`}><strong>{copy.kitTitle}</strong><span>{copy.kitBody}</span><b>→</b></a><a href={`${prefix}/auditlog`}><strong>{copy.auditTitle}</strong><span>{copy.auditBody}</span><b>→</b></a></div><section><h2>{copy.principles}</h2><ul><li>{copy.versioned}</li><li>{copy.localized}</li><li>{copy.evidence}</li></ul></section></main>
<style>main{max-width:900px;margin:auto;padding:clamp(48px,8vw,90px) 24px 90px}.eyebrow{color:var(--amber);font:11px "JetBrains Mono",monospace}h1{font-size:clamp(38px,6vw,60px);line-height:1.03;letter-spacing:-.03em;margin:14px 0}.lead{max-width:720px;color:var(--muted);font-size:17px;margin-bottom:46px}h2{font-size:17px;margin:30px 0 15px}.choices{display:grid;grid-template-columns:1fr 1fr;gap:14px}.choices a{display:grid;grid-template-columns:1fr auto;gap:7px;padding:20px;color:var(--text);text-decoration:none;background:var(--surface);border:1px solid var(--border);border-radius:14px}.choices a:hover{border-color:var(--border-strong)}.choices strong,.choices span{grid-column:1}.choices span,li{color:var(--muted);font-size:14px}.choices b{grid-row:1/3;grid-column:2;align-self:center;color:var(--amber)}section{margin-top:34px;padding:22px;background:var(--surface);border:1px solid var(--border);border-radius:14px}section h2{margin-top:0}li+li{margin-top:9px}@media(max-width:650px){.choices{grid-template-columns:1fr}}</style>
