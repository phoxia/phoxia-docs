<script lang="ts">
  const products = [
    ["Phoxia Kit", "Configure Claude Code and Codex with repository-specific context, safe workflows and verification.", "CLI", "/kit"],
    ["Phoxia ID", "Authentication and identity primitives shared across Phoxia products.", "SDK", ""],
    ["Phoxia Watch", "Project health signals and status surfaces for your repositories.", "API", ""],
    ["Phoxia Tools", "Supporting command-line utilities for the Phoxia ecosystem.", "CLI", ""],
    ["Phoxia Audit Log", "Audit logging for security-sensitive activity across Phoxia products.", "API", ""]
  ];
  const shared = [["⚑","Getting started with Phoxia"],["◉","Authentication & identity concepts"],["⇄","Integration standards"],["⛨","Security & privacy"],["{}","API conventions"],[">_","CLI conventions"],["§","Public RFCs"],["✎","Contributing"],["?","Support & troubleshooting"]];
  const activity = [["docs","Product documentation","Coming soon"],["rfc","Public RFC activity","Empty"],["docs","Shared documentation activity","Empty"],["migrate","Migration activity","Empty"]];
</script>

<svelte:head><title>Phoxia • Docs</title><meta name="description" content="Documentation for the Phoxia ecosystem" /></svelte:head>

<main id="main-content">
  <section class="hero">
    <div class="eyebrow"><i></i>Phoxia ecosystem documentation</div>
    <h1>Documentation for the Phoxia ecosystem</h1>
    <p>Product guides and shared standards across Phoxia products. Documentation is being prepared.</p>
    <div class="search"><span>Search coming soon</span></div>
    <small>Search is not available yet.</small>
  </section>

  <section class="directory">
    <div class="section-title"><h2>Products</h2><span>0 documented</span></div>
    <div class="products">
      {#each products as product}
        {#if product[3]}<a class="product planned" href={product[3]}>
          <div class="product-title"><strong>{product[0]}</strong><span>Coming soon</span></div>
          <p>{product[1]}</p><div class="metadata"><code>{product[2]}</code><span>Documentation pending</span></div><b>Coming soon</b>
        </a>{:else}<article class="product planned">
          <div class="product-title"><strong>{product[0]}</strong><span>Coming soon</span></div>
          <p>{product[1]}</p><div class="metadata"><code>{product[2]}</code><span>Documentation pending</span></div><b>Coming soon</b>
        </article>{/if}
      {/each}
    </div>
  </section>

  <section class="lower">
    <div id="shared" class="shared"><h2>Shared documentation</h2><div>{#each shared as item}<div class="disabled"><span>{item[0]}</span>{item[1]}<small>Coming soon</small></div>{/each}</div></div>
    <aside id="activity"><h2>Recent activity</h2><div class="activity">{#each activity as item}<div class="activity-item"><em class={item[0]}>{item[0]}</em><span><strong>{item[1]}</strong><small>{item[2]}</small></span></div>{/each}</div><p>No documented activity yet.</p></aside>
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
  code { font: 11px "JetBrains Mono",monospace; color: var(--muted); background: var(--surface2); border: 1px solid var(--border); border-radius: 6px; padding: 3px 7px; }
  .hero small { display: block; color: var(--muted); margin-top: 10px; }
  .directory, .lower { max-width: 1120px; margin: auto; padding: clamp(28px,4vw,44px) clamp(20px,4vw,44px) clamp(20px,3vw,32px); }
  .section-title { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 20px; }
  h2 { font-size: 15px; margin: 0 0 16px; }
  .section-title h2 { margin: 0; }
  .section-title span { font: 12px "JetBrains Mono",monospace; color: var(--muted); }
  .products { display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; }
  .product { display: flex; flex-direction: column; padding: 20px; color: var(--text); text-decoration: none; background: var(--surface); border: 1px solid var(--border); border-radius: 15px; }
  .product:hover { border-color: var(--border-strong); }
  .product.planned { opacity: .62; }
  .product-title { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
  .product-title strong { font-size: 16.5px; }
  .product-title span, em { font: 10px "JetBrains Mono",monospace; color: var(--muted); border: 1px solid var(--border); padding: 2px 8px; border-radius: 999px; }
  em.release { color: #28c840; border-color: color-mix(in srgb,#28c840 40%,var(--border)); }
  em.docs { color: var(--amber); border-color: color-mix(in srgb,var(--amber) 40%,var(--border)); }
  .product p { color: var(--muted); font-size: 13.5px; flex: 1; margin: 0 0 14px; }
  .metadata { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 14px; }
  .metadata span { font-size: 11.5px; color: var(--muted); }
  .product b { color: var(--amber); font-size: 13px; }
  .planned b { color: var(--muted); }
  .lower { padding-bottom: clamp(56px,8vw,90px); display: flex; gap: 44px; align-items: flex-start; }
  .shared { flex: 1 1 460px; }
  .shared > div { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .shared .disabled { display: flex; align-items: center; gap: 11px; color: var(--text); background: var(--surface); border: 1px solid var(--border); border-radius: 11px; padding: 12px 14px; font-size: 13.5px; font-weight: 500; opacity: .62; }
  .shared .disabled > span { width: 26px; height: 26px; display: grid; place-items: center; color: var(--amber); background: var(--surface2); border: 1px solid var(--border); border-radius: 7px; font: 12px "JetBrains Mono",monospace; }
  .shared .disabled small { margin-left: auto; color: var(--muted); font-size: 10px; }
  aside { flex: 1 1 300px; min-width: 280px; }
  .activity { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 6px 4px; }
  .activity-item { display: flex; gap: 12px; padding: 12px 14px; color: var(--text); border-radius: 10px; }
  .activity em { height: fit-content; font-style: normal; }
  em.rfc { color: var(--violet); border-color: color-mix(in srgb,var(--violet) 40%,var(--border)); }
  .activity strong, .activity small { display: block; }
  .activity strong { font-size: 13.5px; font-weight: 500; }
  .activity small, aside > p { font: 11px "JetBrains Mono",monospace; color: var(--muted); margin-top: 2px; }
  aside > p { margin: 12px 4px 0; }
  @media (max-width: 900px) { .products { grid-template-columns: repeat(2,1fr); } .lower { gap: 28px; flex-wrap: wrap; } }
  @media (max-width: 560px) { .products, .shared > div { grid-template-columns: 1fr; } }
</style>
