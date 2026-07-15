<script lang="ts">
  import luxExplaining from "@phoxia/lux/assets/lux/lux-explaining.svg?url";
  import { onMount } from "svelte";
  import { buildCommand, type Mode, type Profile, type QuickStartOptions, type Target } from "$lib/quickstart/options";
  import { translations } from "$lib/i18n/translations";
  import { docsHref, type Locale } from "$lib/content/products";
  let { version, locale: requestedLocale = "en" } = $props<{ version: string; locale?: Locale }>();
  const locale: Locale = $derived(requestedLocale);
  const copy = $derived(translations[locale].quickStart);
  let options = $state<QuickStartOptions>({});
  let experience = $state<"recommended"|"customize">("recommended");
  let copyState = $state<"idle"|"copied"|"selected">("idle");
  let status = $state("");
  let referrerHref = $state<string>();
  const backHref = $derived(referrerHref ?? docsHref("kit", version, "", locale));
  const command = $derived(buildCommand(options));
  const profiles: Profile[] = ["personal","work","phoxia","specialist"];
  const profileLabel = (value: Profile) => locale === "pt-BR" ? ({personal:"Pessoal",work:"Trabalho",phoxia:"Phoxia",specialist:"Especialista"}[value]) : value === "phoxia" ? "Phoxia" : value[0].toUpperCase()+value.slice(1);
  const stepLabel = (number: number) => `${locale === "pt-BR" ? "Etapa" : "Step"} ${number}/10`;
  function reset(){options={};copyState="idle";status=""}
  function setExperience(value: "recommended"|"customize"){experience=value;if(value==="recommended")reset()}
  async function copyCommand(){try{await navigator.clipboard.writeText(command);copyState="copied";status=copy.commandCopied}catch{const code=document.querySelector<HTMLElement>(".command code");if(code){const range=document.createRange();range.selectNodeContents(code);getSelection()?.removeAllRanges();getSelection()?.addRange(range)}copyState="selected";status=copy.commandSelected}setTimeout(()=>{copyState="idle";status=""},1500)}
  onMount(() => {
    try {
      const stored = sessionStorage.getItem("phoxia-docs-quickstart-return");
      sessionStorage.removeItem("phoxia-docs-quickstart-return");
      if (stored) { referrerHref = stored; return; }
    } catch {}
    if (document.referrer) {
      const referrer = new URL(document.referrer);
      if (referrer.origin === location.origin && referrer.pathname !== location.pathname) referrerHref = `${referrer.pathname}${referrer.search}${referrer.hash}`;
    }
  });
</script>

<svelte:head><title>Phoxia • Kit Quick Start</title><meta name="description" content={copy.lead} /></svelte:head>
<main id="main-content" class="quickstart">
  <a class="back" href={backHref}>← {locale === "pt-BR" ? "Voltar para a documentação do Kit" : "Back to Kit docs"}</a>
  <header class="intro"><div><p class="eyebrow"><i></i>{copy.eyebrow}<strong class="version">Kit v{version}</strong></p><h1>{copy.title}</h1><p>{copy.lead}</p></div><img src={luxExplaining} alt="Lux" /></header>
  <div class="experience" aria-label={locale === "pt-BR" ? "Modo de configuração" : "Setup mode"}><button aria-pressed={experience==="recommended"} onclick={()=>setExperience("recommended")}>{copy.recommended}</button><button aria-pressed={experience==="customize"} onclick={()=>setExperience("customize")}>{copy.customize}</button></div>
  <div class="quick-layout"><div class="steps">
    <section class="step"><b>1</b><div><small>{stepLabel(1)}</small><h2>{copy.repository}</h2><p>{copy.repositoryBody}</p></div></section>
    <section class="step"><b>2</b><div><small>{stepLabel(2)}</small><h2>{copy.targets}</h2>{#if experience==="customize"}<div class="choices"><button aria-pressed={(options.targets??"all")==="all"} onclick={()=>options.targets="all"}>{copy.all}</button><button aria-pressed={options.targets==="claude"} onclick={()=>options.targets="claude"}>{copy.claude}</button><button aria-pressed={options.targets==="codex"} onclick={()=>options.targets="codex"}>{copy.codex}</button></div>{:else}<p class="selection">{copy.all}</p>{/if}</div></section>
    <section class="step"><b>3</b><div><small>{stepLabel(3)}</small><h2>{copy.profile}</h2>{#if experience==="customize"}<div class="choices">{#each profiles as profile}<button aria-pressed={(options.profile??"personal")===profile} onclick={()=>options.profile=profile}>{profileLabel(profile)}</button>{/each}</div>{:else}<p class="selection">{profileLabel("personal")}</p>{/if}</div></section>
    <section class="step"><b>4</b><div><small>{stepLabel(4)}</small><h2>{copy.mode}</h2>{#if experience==="customize"}<div class="choices">{#each [["add",copy.add],["update",copy.update],["replace",copy.replace]] as choice}<button aria-pressed={(options.mode??"add")===choice[0]} onclick={()=>options.mode=choice[0] as Mode}>{choice[1]}</button>{/each}</div>{:else}<p class="selection">{copy.add}</p>{/if}</div></section>
    <section class="step"><b>5</b><div><small>{stepLabel(5)}</small><h2>{copy.skills}</h2>{#if experience==="customize"}<div class="choices"><button aria-pressed={!options.vendorSkills} onclick={()=>options.vendorSkills=false}>{copy.installed}</button><button aria-pressed={options.vendorSkills===true} onclick={()=>options.vendorSkills=true}>{copy.vendored}</button></div>{:else}<p class="selection">{copy.installed}</p>{/if}</div></section>
    <section class="step"><b>6</b><div><small>{stepLabel(6)}</small><h2>{copy.preview}</h2>{#if experience==="customize"}<div class="choices"><button aria-pressed={!options.dryRun} onclick={()=>options.dryRun=false}>{copy.confirm}</button><button aria-pressed={options.dryRun===true} onclick={()=>options.dryRun=true}>{copy.dry}</button></div>{:else}<p class="selection">{copy.confirm}</p>{/if}</div></section>
    <section class="step"><b>7</b><div><small>{stepLabel(7)}</small><h2>{copy.impact}</h2><p>{copy.impactBody}</p><dl class="impact-review"><div><dt>{copy.createLabel}</dt><dd>{copy.none}</dd></div><div><dt>{copy.updateLabel}</dt><dd>{copy.none}</dd></div><div><dt>{copy.preserveLabel}</dt><dd>{copy.managedBoundary}</dd></div><div><dt>{copy.removeLabel}</dt><dd>{copy.none}</dd></div><div><dt>{copy.backupLabel}</dt><dd><code>.phoxia/backups/</code></dd></div></dl></div></section>
    <section class="step warning"><b>8</b><div><small>{stepLabel(8)}</small><h2>{copy.warnings}</h2><p>{copy.warningBody}</p></div></section>
    <section class="step"><b>9</b><div><small>{stepLabel(9)}</small><h2>{copy.copy}</h2><p>{copy.copyBody}</p></div></section>
    <section class="step"><b>10</b><div><small>{stepLabel(10)}</small><h2>{copy.run}</h2><p>{copy.runBody}</p></div></section>
  </div><aside class="plan"><h2>{copy.plan}</h2><dl><div><dt>{copy.targetsLabel}</dt><dd>{options.targets??"all"}</dd></div><div><dt>{copy.profileLabel}</dt><dd>{options.profile??"personal"}</dd></div><div><dt>{copy.modeLabel}</dt><dd>{options.mode??"add"}</dd></div><div><dt>{copy.skillsLabel}</dt><dd>{options.vendorSkills?"vendored":"installed"}</dd></div><div><dt>{copy.executionLabel}</dt><dd>{options.dryRun?"dry run":"confirm"}</dd></div></dl><div class="command"><span>$</span><code>{command}</code><button aria-label="Copy command" onclick={copyCommand}>{copyState==="copied"?copy.copied:copyState==="selected"?copy.selected:copy.copyButton}</button></div>{#if status}<p class="sr-status" role="status" aria-live="polite">{status}</p>{/if}<p class="readonly">{copy.readonly}</p><button class="reset" onclick={reset}>{copy.reset}</button></aside></div>
</main>

<style>
  .back{display:inline-flex;align-items:center;min-height:44px;margin-bottom:18px;color:var(--muted);font-size:13px;text-decoration:none}.back:hover{color:var(--text)}.back:focus-visible{outline:2px solid var(--amber);outline-offset:3px}
  .quickstart{max-width:1180px;margin:auto;padding:clamp(36px,6vw,64px) clamp(20px,4vw,44px) 90px}.intro{display:flex;justify-content:space-between;gap:24px;margin-bottom:24px}.intro>div{max-width:720px}.intro img{width:68px}.eyebrow{display:inline-flex;align-items:center;gap:8px;color:var(--muted);font:12px "JetBrains Mono",monospace;border:1px solid var(--border);border-radius:999px;padding:5px 11px}.eyebrow i{width:6px;height:6px;border-radius:50%;background:var(--amber)}.version{color:var(--amber)}h1{font-size:clamp(34px,5vw,52px);line-height:1.06;letter-spacing:-.028em;margin:0 0 12px}.intro div>p:last-child,.step p,.readonly{color:var(--muted)}.experience{display:inline-flex;gap:4px;margin-bottom:28px;padding:4px;border:1px solid var(--border);border-radius:11px;background:var(--surface)}.experience button{min-height:38px;padding:7px 14px;border:0;border-radius:7px;background:transparent;color:var(--muted);cursor:pointer}.experience button[aria-pressed="true"]{background:var(--surface2);color:var(--text);box-shadow:0 1px 4px color-mix(in srgb,var(--text) 10%,transparent)}.quick-layout{display:flex;gap:40px;align-items:flex-start}.steps{flex:1;position:relative}.steps:before{content:"";position:absolute;left:15px;top:20px;bottom:20px;width:2px;background:linear-gradient(var(--amber),var(--violet))}.step{position:relative;display:grid;grid-template-columns:32px minmax(0,1fr);gap:16px;padding-bottom:16px}.step>b{z-index:1;display:grid;place-items:center;width:32px;height:32px;border:2px solid var(--amber);border-radius:50%;background:var(--bg);color:var(--amber);font:12px "JetBrains Mono",monospace}.step>div{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:16px}.step small{float:right;color:var(--muted);font:10px "JetBrains Mono",monospace}.step h2{font-size:16px;margin:0 0 10px}.step p{font-size:13px}.selection{margin:0;padding:9px 11px;border:1px solid var(--border);border-radius:8px;background:var(--surface2);color:var(--text)!important}.warning>div{border-color:color-mix(in srgb,var(--amber) 32%,var(--border));background:color-mix(in srgb,var(--amber) 6%,var(--surface))}.choices{display:flex;flex-wrap:wrap;gap:7px}.choices button,.reset,.command button{min-height:44px;border:1px solid var(--border);border-radius:9px;background:var(--bg);color:var(--text);padding:8px 12px;cursor:pointer}.choices button[aria-pressed="true"]{border-color:var(--amber);background:var(--surface2)}.impact-review{display:grid;gap:7px;margin:14px 0 0}.impact-review div{display:grid;grid-template-columns:90px minmax(0,1fr);gap:10px}.impact-review dt{color:var(--muted);font:11px "JetBrains Mono",monospace}.impact-review dd{margin:0;color:var(--text);font-size:12.5px}.plan{position:sticky;top:76px;min-width:0;flex:0 0 350px;background:var(--surface);border:1px solid var(--border-strong);border-radius:14px;padding:18px;box-shadow:var(--shadow)}.plan h2{font-size:16px;margin:0 0 14px}.plan dl{display:grid;gap:8px}.plan dl div{display:flex;justify-content:space-between}.plan dt{color:var(--muted);font:11px "JetBrains Mono",monospace}.plan dd{margin:0}.command{display:flex;min-width:0;overflow:hidden;align-items:center;gap:8px;margin-top:16px;padding:8px;background:var(--bg);border:1px solid var(--border-strong);border-radius:10px}.command>span,.command button{flex:none}.command>span{color:var(--amber)}.command code{display:block;flex:1;min-width:0;overflow-x:auto;white-space:nowrap;font:12px "JetBrains Mono",monospace}.readonly{font-size:11px}.reset{width:100%;background:transparent}.sr-status{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0,0,0,0)}@media(max-width:900px){.quick-layout{flex-direction:column}.plan{position:static;box-sizing:border-box;order:2;width:100%;flex:auto}.steps{width:100%}}@media(max-width:560px){.intro img{width:48px}.choices{display:grid}.choices button{width:100%;text-align:left}.step>div{padding:14px}}
  .experience button{min-height:44px}
</style>
