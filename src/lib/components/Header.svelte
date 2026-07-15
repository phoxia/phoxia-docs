<script lang="ts">
  import luxHappy from "@phoxia/lux/assets/lux/lux-happy.svg?url";
  import ChevronDown from "lucide-svelte/icons/chevron-down";
  import Github from "lucide-svelte/icons/github";
  import Monitor from "lucide-svelte/icons/monitor";
  import Moon from "lucide-svelte/icons/moon";
  import Search from "lucide-svelte/icons/search";
  import Sun from "lucide-svelte/icons/sun";
  import { page } from "$app/state";
  import { localeHref } from "$lib/content/products";
  import { onMount } from "svelte";

  type Theme = "system" | "light" | "dark";
  let languageOpen = $state(false);
  let themeOpen = $state(false);
  let theme = $state<Theme>("system");
  const themes: Theme[] = ["system", "light", "dark"];
  let media: MediaQueryList;
  let locale = $derived(page.url.pathname.startsWith("/pt-BR") ? "pt-BR" : "en");
  let isPtBR = $derived(locale === "pt-BR");
  let englishPath = $derived(localeHref(page.url.pathname, "en"));
  let portuguesePath = $derived(localeHref(page.url.pathname, "pt-BR"));

  function applyTheme(value: Theme) {
    theme = value;
    try { localStorage.setItem("phoxia-docs-theme", value); } catch {}
    const dark = value === "dark" || (value === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    themeOpen = false;
  }

  function applySystemTheme() {
    if (theme === "system") document.documentElement.dataset.theme = media.matches ? "dark" : "light";
  }

  onMount(() => {
    media = matchMedia("(prefers-color-scheme: dark)");
    let stored: string | null = null;
    try { stored = localStorage.getItem("phoxia-docs-theme"); } catch {}
    applyTheme(themes.includes(stored as Theme) ? stored as Theme : "system");
    const closeMenus = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !(event.target as Element).closest(".menu")) {
        languageOpen = false;
        themeOpen = false;
      }
    };
    media.addEventListener("change", applySystemTheme);
    document.addEventListener("click", closeMenus);
    document.addEventListener("keydown", closeMenus);
    return () => {
      media.removeEventListener("change", applySystemTheme);
      document.removeEventListener("click", closeMenus);
      document.removeEventListener("keydown", closeMenus);
    };
  });
</script>

<a class="skip-link" href="#main-content">{isPtBR ? "Pular para o conteúdo" : "Skip to content"}</a>
<header>
  <div class="bar">
    <a class="brand" href="/" aria-label="Phoxia Docs, home">
      <img src={luxHappy} alt="Lux" width="26" height="26" />
      <strong>Phoxia Docs</strong><span class="domain">docs.phoxia.org</span>
    </a>
    <button class="search-trigger" aria-label={isPtBR ? "Buscar na documentação Phoxia" : "Search in Phoxia Docs"} data-search-open><Search size={16} aria-hidden="true" /><span>{isPtBR ? "Buscar na documentação Phoxia" : "Search in Phoxia Docs"}</span><kbd>⌘K</kbd></button>
    <nav aria-label="Utility navigation">
      <div class="menu">
        <button aria-label="Language" aria-expanded={languageOpen} onclick={() => { languageOpen = !languageOpen; themeOpen = false; }}><span class="accent">{locale === "pt-BR" ? "PT-BR" : "EN"}</span><ChevronDown size={12} /></button>
        {#if languageOpen}<div class="popover language"><a class:selected={locale === "en"} aria-current={locale === "en" ? "page" : undefined} href={englishPath}>English</a><a class:selected={locale === "pt-BR"} aria-current={locale === "pt-BR" ? "page" : undefined} href={portuguesePath}>Português</a></div>{/if}
      </div>
      <div class="menu">
        <button aria-label="Theme" aria-expanded={themeOpen} onclick={() => { themeOpen = !themeOpen; languageOpen = false; }}>
          {#if theme === "light"}<Sun size={15} />{:else if theme === "dark"}<Moon size={15} />{:else}<Monitor size={15} />{/if}<ChevronDown size={12} />
        </button>
        {#if themeOpen}<div class="popover themes"><button aria-pressed={theme === "system"} onclick={() => applyTheme("system")}><Monitor size={15} />{isPtBR ? "Sistema" : "System"}</button><button aria-pressed={theme === "light"} onclick={() => applyTheme("light")}><Sun size={15} />{isPtBR ? "Claro" : "Light"}</button><button aria-pressed={theme === "dark"} onclick={() => applyTheme("dark")}><Moon size={15} />{isPtBR ? "Escuro" : "Dark"}</button></div>{/if}
      </div>
      <a class="github" href="https://github.com/phoxia" rel="noreferrer"><Github size={15} />GitHub</a>
    </nav>
  </div>
</header>

<style>
  header { position: sticky; top: 0; z-index: 40; backdrop-filter: blur(14px); background: color-mix(in srgb, var(--bg) 82%, transparent); border-bottom: 1px solid var(--border); }
  .bar { padding: 10px clamp(20px,4vw,44px); display: grid; grid-template-columns: minmax(0,1fr) minmax(440px,520px) minmax(0,1fr); align-items: center; gap: 18px; }
  .brand, nav, button, .github { display: flex; align-items: center; }
  .brand { gap: 10px; color: var(--text); text-decoration: none; font-size: 15px; letter-spacing: -.01em; }
  .domain { font: 11px "JetBrains Mono", monospace; color: var(--muted); border: 1px solid var(--border); padding: 1px 6px; border-radius: 5px; }
  nav { gap: 8px; justify-self: end; }
  .menu { position: relative; }
  button, .github { gap: 6px; background: transparent; border: 1px solid var(--border); color: var(--muted); font-size: 12.5px; padding: 6px 9px; border-radius: 9px; cursor: pointer; text-decoration: none; }
  .search-trigger{width:100%;min-height:40px;justify-content:flex-start;padding:8px 12px}.search-trigger kbd{margin-left:auto;font:9px "JetBrains Mono",monospace;color:var(--muted)}
  .github { color: var(--text); font-size: 13px; padding-inline: 11px; }
  button:hover, .github:hover { color: var(--text); border-color: var(--border-strong); }
  .accent { color: var(--amber); font: 12px "JetBrains Mono", monospace; }
  .popover { position: absolute; right: 0; top: calc(100% + 8px); background: var(--surface); border: 1px solid var(--border-strong); border-radius: 12px; box-shadow: var(--shadow); padding: 6px; z-index: 60; }
  .popover a, .popover button { width: 100%; border: 0; color: var(--text); padding: 8px 10px; border-radius: 8px; text-decoration: none; white-space: nowrap; }
  .popover a { display: flex; font-size: 13px; }
  .popover .selected { background: var(--surface2); font-weight: 600; }
  .language { width: max-content; min-width: 126px; }
  .themes { width: 150px; }
  .themes button { justify-content: flex-start; }
  @media (max-width: 900px) { .bar{grid-template-columns:minmax(0,1fr) minmax(260px,380px) auto}.domain,.github{display:none} }
  @media (max-width: 700px) { .bar{display:flex;padding-inline:20px}.brand{margin-right:auto}.search-trigger{width:44px;min-height:44px;justify-content:center;padding:0}.search-trigger span,.search-trigger kbd{display:none} }
</style>
