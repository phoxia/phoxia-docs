<script lang="ts">
  import type { Locale } from "$lib/content/products";

  type Kind = "contributing" | "support";
  let { kind, locale = "en" } = $props<{ kind: Kind; locale?: Locale }>();
  const pt = $derived(locale === "pt-BR");
  const copy = $derived(kind === "contributing"
    ? {
        title: pt ? "Como contribuir com a Phoxia Docs" : "Contributing to Phoxia Docs",
        lead: pt ? "Proponha mudanças públicas, verificáveis e compatíveis com os limites do projeto." : "Propose public, verifiable changes that respect the project's boundaries.",
        sections: pt ? [
          ["Antes de alterar", "Leia AGENTS.md e .phoxia/project.yaml. Abra uma issue antes de uma grande mudança de arquitetura da informação ou entre domínios."],
          ["Antes de enviar", "Execute npm run verify. Atualize os guias e o registro durável correto quando o comportamento documentado mudar."],
          ["Limites", "Nunca envie credenciais, dados pessoais, trabalho privado, material de empregador ou conteúdo copiado com licença incompatível."]
        ] : [
          ["Before changing", "Read AGENTS.md and .phoxia/project.yaml. Open an issue before a large information-architecture or cross-domain change."],
          ["Before submitting", "Run npm run verify. Update guides and the correct durable record when documented behavior changes."],
          ["Boundaries", "Never submit credentials, personal data, private work, employer material or copied content with an incompatible license."]
        ],
        action: pt ? "Propor uma mudança" : "Propose a change",
        href: "https://github.com/phoxia/phoxia-docs/issues/new"
      }
    : {
        title: pt ? "Suporte e solução de problemas" : "Support and troubleshooting",
        lead: pt ? "Use o canal correto para que o problema possa ser reproduzido sem expor informações sensíveis." : "Use the right reporting path so the problem can be reproduced without exposing sensitive information.",
        sections: pt ? [
          ["Problema na documentação", "Pesquise primeiro. Depois informe a rota afetada, o comportamento esperado e o que encontrou em uma issue pública."],
          ["Problema em build ou comando", "Inclua a versão do produto, o comando, a saída sanitizada e os passos de reprodução."],
          ["Vulnerabilidade de segurança", "Não use uma issue pública. Use o relatório privado de vulnerabilidades do GitHub. Esta página não promete prazo de resposta."]
        ] : [
          ["Documentation problem", "Search first. Then report the affected route, expected behavior and what you found in a public issue."],
          ["Build or command problem", "Include the product version, command, sanitized output and reproduction steps."],
          ["Security vulnerability", "Do not use a public issue. Use GitHub private vulnerability reporting. This page promises no response SLA."]
        ],
        action: pt ? "Usar o relatório privado de vulnerabilidades" : "Use private vulnerability reporting",
        href: "https://github.com/phoxia/phoxia-docs/security/advisories/new"
      });
</script>

<svelte:head><title>Phoxia • {kind === "contributing" ? (pt ? "Como contribuir" : "Contributing") : (pt ? "Suporte" : "Support")}</title><meta name="description" content={copy.lead} /></svelte:head>
<main id="main-content">
  <a class="back" href={pt ? "/pt-BR" : "/"}>← {pt ? "Voltar para a documentação" : "Back to Docs"}</a>
  <p class="eyebrow">{kind === "contributing" ? "Community" : "Help"}</p>
  <h1>{copy.title}</h1><p class="lead">{copy.lead}</p>
  <div class="sections">{#each copy.sections as section}<section><h2>{section[0]}</h2><p>{section[1]}</p></section>{/each}</div>
  <a class="action" href={copy.href} rel="noreferrer">{copy.action} →</a>
</main>

<style>
  main{max-width:900px;margin:auto;padding:clamp(48px,8vw,90px) 24px 90px}.back{display:inline-flex;align-items:center;min-height:44px;color:var(--muted);text-decoration:none;font-size:13px}.eyebrow{margin-top:24px;color:var(--amber);font:11px "JetBrains Mono",monospace}h1{font-size:clamp(38px,6vw,60px);line-height:1.03;letter-spacing:-.03em;margin:14px 0}.lead{max-width:720px;color:var(--muted);font-size:17px;margin-bottom:38px}.sections{display:grid;gap:12px}section{padding:20px;background:var(--surface);border:1px solid var(--border);border-radius:14px}h2{margin:0 0 8px;font-size:16px}section p{margin:0;color:var(--muted);font-size:14px}.action{display:inline-flex;align-items:center;min-height:44px;margin-top:24px;color:var(--amber);font-weight:600;text-decoration:none}.action:focus-visible{outline:2px solid var(--amber);outline-offset:3px}
</style>
