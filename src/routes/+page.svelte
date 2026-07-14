<script lang="ts">
  import Search from "lucide-svelte/icons/search";

  const products = [
    ["Phoxia Kit", "Configure Claude Code and Codex with repository-specific context, safe workflows and verification.", "v1.0.0", "CLI", "Updated 2026-01-14", "/kit", "Stable"],
    ["Phoxia ID", "Authentication and identity primitives shared across Phoxia products.", "v0.6.0", "SDK", "Updated 2026-01-05", "#", "Preview"],
    ["Phoxia Watch", "Project health signals and status surfaces for your repositories.", "v0.3.0", "API", "Updated 2025-12-20", "#", "Preview"],
    ["Phoxia Tools", "Supporting command-line utilities for the Phoxia ecosystem.", "—", "CLI", "Docs in progress", "#", "Planned"],
    ["Phoxia Archive", "Long-term storage and retrieval for project artifacts.", "—", "", "Planned", "#", "Planned"]
  ];
  const shared = [["⚑","Getting started with Phoxia"],["◉","Authentication & identity concepts"],["⇄","Integration standards"],["⛨","Security & privacy"],["{}","API conventions"],[">_","CLI conventions"],["§","Public RFCs"],["✎","Contributing"],["?","Support & troubleshooting"]];
  const activity = [["release","Phoxia Kit 1.0.0 released","changelog.phoxia.org · 2026-01-14"],["rfc","RFC 014 · Manifest schema v1 accepted","docs.phoxia.org/rfcs · 2026-01-10"],["docs","Integration standards updated","shared docs · 2026-01-08"],["migrate","Legacy phoxia.dev/v2 manifest deprecated","migration guide · 2026-01-02"]];
</script>

<svelte:head><title>Phoxia • Docs</title><meta name="description" content="Documentation for the Phoxia ecosystem" /></svelte:head>

<main id="main-content">
  <section class="hero">
    <div class="eyebrow"><i></i>Phoxia ecosystem documentation</div>
    <h1>Documentation for the Phoxia ecosystem</h1>
    <p>Product guides, shared standards and public RFCs across every Phoxia product. Pick a product to dive in, or search everything at once.</p>
    <div class="search"><Search size={17} aria-hidden="true" /><span>Search all documentation</span><kbd>⌘K</kbd></div>
    <small>Search covers product docs, shared standards and public RFCs.</small>
  </section>

  <section class="directory">
    <div class="section-title"><h2>Products</h2><span>3 documented</span></div>
    <div class="products">
      {#each products as product}
        <a class:planned={product[6] === "Planned"} class="product" href={product[5]}>
          <div class="product-title"><strong>{product[0]}</strong><span class:stable={product[6] === "Stable"} class:preview={product[6] === "Preview"}>{product[6]}</span></div>
          <p>{product[1]}</p><div class="metadata"><code>{product[2]}</code>{#if product[3]}<code>{product[3]}</code>{/if}<span>{product[4]}</span></div>
          <b>{product[6] === "Planned" ? "Coming soon" : product[0] === "Phoxia Watch" ? "Read preview docs →" : "Start here →"}</b>
        </a>
      {/each}
    </div>
  </section>

  <section class="lower">
    <div id="shared" class="shared"><h2>Shared documentation</h2><div>{#each shared as item}<a href="/#shared"><span>{item[0]}</span>{item[1]}</a>{/each}</div></div>
    <aside id="activity"><h2>Recent activity</h2><div class="activity">{#each activity as item}<a href="/#activity" aria-label={`${item[0]} activity`}><em class={item[0]}>{item[0]}</em><span><strong>{item[1]}</strong><small>{item[2]}</small></span></a>{/each}</div><p>Releases open on changelog.phoxia.org</p></aside>
  </section>
</main>

<style>
  main { min-height: 100vh; }
  .hero { max-width: 960px; margin: auto; padding: clamp(36px,6vw,68px) clamp(20px,4vw,44px) clamp(24px,3vw,36px); text-align: center; }
  .eyebrow { display: inline-flex; align-items: center; gap: 8px; font: 12px "JetBrains Mono",monospace; color: var(--muted); border: 1px solid var(--border); padding: 5px 11px; border-radius: 999px; margin-bottom: 20px; }
  .eyebrow i { width: 6px; height: 6px; border-radius: 50%; background: var(--amber); }
  h1 { font-size: clamp(30px,4.4vw,52px); line-height: 1.05; letter-spacing: -.028em; margin: 0 0 14px; }
  .hero > p { font-size: clamp(15px,2vw,17px); color: var(--muted); max-width: 600px; margin: 0 auto 26px; }
  .search { max-width: 560px; margin: auto; display: flex; align-items: center; gap: 12px; background: var(--surface); border: 1px solid var(--border-strong); border-radius: 13px; padding: 13px 16px; box-shadow: var(--shadow); color: var(--muted); }
  .search span { flex: 1; text-align: left; font-size: 15px; }
  kbd, code { font: 11px "JetBrains Mono",monospace; color: var(--muted); background: var(--surface2); border: 1px solid var(--border); border-radius: 6px; padding: 3px 7px; }
  .hero small { display: block; color: var(--muted); margin-top: 10px; }
  .directory, .lower { max-width: 1120px; margin: auto; padding: clamp(28px,4vw,44px) clamp(20px,4vw,44px) clamp(20px,3vw,32px); }
  .section-title { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 20px; }
  h2 { font-size: 15px; margin: 0 0 16px; }
  .section-title h2 { margin: 0; }
  .section-title span { font: 12px "JetBrains Mono",monospace; color: var(--muted); }
  .products { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
  .product { display: flex; flex-direction: column; padding: 20px; color: var(--text); text-decoration: none; background: var(--surface); border: 1px solid var(--border); border-radius: 15px; }
  .product:hover, .shared a:hover { border-color: var(--border-strong); }
  .product.planned { opacity: .62; }
  .product-title { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
  .product-title strong { font-size: 16.5px; }
  .product-title span, em { font: 10px "JetBrains Mono",monospace; color: var(--muted); border: 1px solid var(--border); padding: 2px 8px; border-radius: 999px; }
  .product-title .stable, em.release { color: #28c840; border-color: color-mix(in srgb,#28c840 40%,var(--border)); }
  .product-title .preview, em.docs { color: var(--amber); border-color: color-mix(in srgb,var(--amber) 40%,var(--border)); }
  .product p { color: var(--muted); font-size: 13.5px; flex: 1; margin: 0 0 14px; }
  .metadata { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 14px; }
  .metadata span { font-size: 11.5px; color: var(--muted); }
  .product b { color: var(--amber); font-size: 13px; }
  .planned b { color: var(--muted); }
  .lower { padding-bottom: clamp(56px,8vw,90px); display: flex; gap: 44px; align-items: flex-start; }
  .shared { flex: 1 1 460px; }
  .shared > div { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .shared a { display: flex; align-items: center; gap: 11px; color: var(--text); text-decoration: none; background: var(--surface); border: 1px solid var(--border); border-radius: 11px; padding: 12px 14px; font-size: 13.5px; font-weight: 500; }
  .shared a span { width: 26px; height: 26px; display: grid; place-items: center; color: var(--amber); background: var(--surface2); border: 1px solid var(--border); border-radius: 7px; font: 12px "JetBrains Mono",monospace; }
  aside { flex: 1 1 300px; min-width: 280px; }
  .activity { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 6px 4px; }
  .activity a { display: flex; gap: 12px; padding: 12px 14px; color: var(--text); text-decoration: none; border-radius: 10px; }
  .activity a:hover { background: var(--surface2); }
  .activity em { height: fit-content; font-style: normal; }
  em.rfc { color: var(--violet); border-color: color-mix(in srgb,var(--violet) 40%,var(--border)); }
  .activity strong, .activity small { display: block; }
  .activity strong { font-size: 13.5px; font-weight: 500; }
  .activity small, aside > p { font: 11px "JetBrains Mono",monospace; color: var(--muted); margin-top: 2px; }
  aside > p { margin: 12px 4px 0; }
  @media (max-width: 900px) { .products { grid-template-columns: repeat(2,1fr); } .lower { gap: 28px; flex-wrap: wrap; } }
  @media (max-width: 560px) { .products, .shared > div { grid-template-columns: 1fr; } }
</style>
