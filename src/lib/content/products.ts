export const locales = ["en", "pt-BR"] as const;
export type Locale = typeof locales[number];

export interface TranslationSource { title: string; description: string; source: string }
export interface DocumentRevision {
  id: string;
  slug: string;
  group: string;
  introduced: string;
  updated: string;
  kind?: "article" | "quickstart";
  translations: Record<Locale, TranslationSource>;
}
export interface DocsGroup {
  id: string;
  color: string;
  translations: Record<Locale, { label: string; summary: string }>;
}
export interface ProductVersion { version: string; date: string; status: "stable" | "archived"; documents: string[] }
export interface ProductDocs {
  slug: string;
  name: string;
  navName: string;
  latestVersion: string;
  groups: DocsGroup[];
  revisions: Record<string, DocumentRevision>;
  versions: ProductVersion[];
}
export interface DocsPath { locale: Locale; product: string; version: string; article: string }

function revision(id: string, slug: string, group: string, introduced: string, updated: string, filename: string, en: [string, string], pt: [string, string], kind?: "quickstart"): DocumentRevision {
  const root = `content/${id.startsWith("auditlog-") ? "auditlog" : "kit"}/revisions/${introduced}`;
  return {
    id, slug, group, introduced, updated, kind,
    translations: {
      en: { title: en[0], description: en[1], source: `${root}/en/${filename}.md` },
      "pt-BR": { title: pt[0], description: pt[1], source: `${root}/pt-BR/${filename}.md` }
    }
  };
}

const kitBase = [
  revision("kit-documentation-standard-r1", "documentation-standard", "governance", "1.0.0", "1.0.0", "DOCUMENTATION-STANDARD", ["Documentation standard", "Required project documentation and sources of truth."], ["Padrão de documentação", "Documentação obrigatória do projeto e fontes de verdade."]),
  revision("kit-failure-abuse-recovery-r1", "failure-abuse-recovery", "governance", "1.0.0", "1.0.0", "FAILURE-ABUSE-RECOVERY", ["Failure, abuse and recovery", "Failure and abuse analysis for significant features."], ["Falhas, abuso e recuperação", "Análise de falhas e abuso para funcionalidades significativas."]),
  revision("kit-global-legal-readiness-r1", "global-legal-readiness", "governance", "1.0.0", "1.0.0", "GLOBAL-LEGAL-READINESS", ["Global legal readiness", "Engineering checklist for privacy, minors, advertising and identity."], ["Prontidão jurídica global", "Checklist de engenharia para privacidade, menores, publicidade e identidade."]),
  revision("kit-how-to-use-skills-r1", "how-to-use-skills", "workflows", "1.0.0", "1.0.0", "HOW-TO-USE-SKILLS", ["Skills", "Portable Phoxia skill names and usage."], ["Skills", "Nomes e uso portáveis das skills Phoxia."]),
  revision("kit-installation-r1", "installation", "start", "1.0.0", "1.0.0", "INSTALLATION", ["Installation", "Non-destructive DevKit installation and launcher behavior."], ["Instalação", "Instalação não destrutiva do DevKit e comportamento dos launchers."]),
  revision("kit-multi-agent-architecture-r1", "multi-agent-architecture", "architecture", "1.0.0", "1.0.0", "MULTI-AGENT-ARCHITECTURE", ["Multi-agent architecture", "Source-of-truth, profile and workspace installation model."], ["Arquitetura multiagente", "Modelo de fonte de verdade, perfis e instalação no workspace."]),
  revision("kit-overlays-r1", "overlays", "architecture", "1.0.0", "1.0.0", "OVERLAYS", ["DevKit overlays", "Private overlay composition without replacing public source."], ["Overlays do DevKit", "Composição de overlays privados sem substituir a fonte pública."]),
  revision("kit-profiles-r1", "profiles", "start", "1.0.0", "1.0.0", "PROFILES", ["Profiles", "Personal, Work, Phoxia and Specialist profile boundaries."], ["Perfis", "Limites dos perfis Personal, Work, Phoxia e Specialist."]),
  revision("kit-project-configuration-r1", "project-configuration", "start", "1.0.0", "1.0.0", "PROJECT-CONFIGURATION", ["Project configuration", "Project initialization, adoption, synchronization and audit."], ["Configuração do projeto", "Inicialização, adoção, sincronização e auditoria do projeto."]),
  revision("kit-project-lifecycle-r1", "project-lifecycle", "workflows", "1.0.0", "1.0.0", "PROJECT-LIFECYCLE", ["Project lifecycle", "Phoxia workflow from brainstorming through operation."], ["Ciclo de vida do projeto", "Fluxo Phoxia do brainstorming à operação."]),
  revision("kit-project-naming-r1", "project-naming", "governance", "1.0.0", "1.0.0", "PROJECT-NAMING", ["Naming", "Preferred application, package and product-page names."], ["Nomenclatura", "Nomes preferidos para aplicações, pacotes e páginas de produto."]),
  revision("kit-release-versioning-r1", "release-versioning", "release", "1.0.0", "1.0.0", "RELEASE-VERSIONING", ["Release and versioning policy", "Independent semantic versions and release channels."], ["Política de releases e versionamento", "Versões semânticas independentes e canais de release."]),
  revision("kit-rfc-governance-r1", "rfc-governance", "governance", "1.0.0", "1.0.0", "RFC-GOVERNANCE", ["RFC, ADR and Feature Record governance", "Decision record scope, identity and translation rules."], ["Governança de RFC, ADR e Feature Record", "Escopo, identidade e tradução dos registros de decisão."]),
  revision("kit-technology-decision-matrix-r1", "technology-decision-matrix", "architecture", "1.0.0", "1.0.0", "TECHNOLOGY-DECISION-MATRIX", ["Technology decision matrix", "Strong technology defaults by workload."], ["Matriz de decisão tecnológica", "Padrões tecnológicos fortes por tipo de carga."]),
  revision("kit-visual-fidelity-r1", "visual-fidelity", "workflows", "1.0.0", "1.0.0", "VISUAL-FIDELITY", ["Visual fidelity", "Design references, visual contracts and regression baselines."], ["Fidelidade visual", "Referências de design, contratos visuais e baselines de regressão."]),
  revision("kit-quick-start-r1", "quick-start", "start", "1.0.0", "1.0.0", "QUICK-START", ["Quick Start", "Build a safe repository setup command."], ["Início rápido", "Monte um comando seguro de configuração do repositório."], "quickstart")
];

const kitGovernance = revision("kit-documentation-governance-r1", "documentation-governance", "governance", "1.0.1", "1.0.1", "DOCUMENTATION-GOVERNANCE", ["Documentation governance", "When to update documentation and decision records."], ["Governança da documentação", "Quando atualizar documentação e registros de decisão."]);
const kitGuided = [
  revision("kit-how-to-use-skills-r2", "how-to-use-skills", "workflows", "1.0.2", "1.0.2", "HOW-TO-USE-SKILLS", ["Skills", "Choose the right Phoxia skill and continue into exact reference."], ["Skills", "Escolha a skill Phoxia correta e continue para a referência exata."]),
  revision("kit-project-lifecycle-r2", "project-lifecycle", "workflows", "1.0.2", "1.0.2", "PROJECT-LIFECYCLE", ["Project lifecycle", "Choose a workflow, then follow the project from discovery through operation."], ["Ciclo de vida do projeto", "Escolha um workflow e acompanhe o projeto da descoberta à operação."]),
  revision("kit-visual-fidelity-r2", "visual-fidelity", "workflows", "1.0.2", "1.0.2", "VISUAL-FIDELITY", ["Visual fidelity", "Move from approved reference to verified visual result."], ["Fidelidade visual", "Avance da referência aprovada ao resultado visual verificado."]),
  revision("kit-documentation-standard-r2", "documentation-standard", "governance", "1.0.2", "1.0.2", "DOCUMENTATION-STANDARD", ["Documentation standard", "Choose the durable documentation owned by a project."], ["Padrão de documentação", "Escolha a documentação durável mantida pelo projeto."]),
  revision("kit-failure-abuse-recovery-r2", "failure-abuse-recovery", "governance", "1.0.2", "1.0.2", "FAILURE-ABUSE-RECOVERY", ["Failure, abuse and recovery", "Analyze significant feature failure and recovery before release."], ["Falhas, abuso e recuperação", "Analise falhas e recuperação de funcionalidades significativas antes do release."]),
  revision("kit-global-legal-readiness-r2", "global-legal-readiness", "governance", "1.0.2", "1.0.2", "GLOBAL-LEGAL-READINESS", ["Global legal readiness", "Identify legal engineering questions without claiming compliance."], ["Prontidão jurídica global", "Identifique questões jurídicas de engenharia sem alegar conformidade."]),
  revision("kit-project-naming-r2", "project-naming", "governance", "1.0.2", "1.0.2", "PROJECT-NAMING", ["Naming", "Apply stable application, package and page names."], ["Nomenclatura", "Aplique nomes estáveis para aplicações, pacotes e páginas."]),
  revision("kit-rfc-governance-r2", "rfc-governance", "governance", "1.0.2", "1.0.2", "RFC-GOVERNANCE", ["RFC, ADR and Feature Record governance", "Choose the correct durable decision record by scope."], ["Governança de RFC, ADR e Feature Record", "Escolha o registro durável correto de acordo com o escopo."]),
  revision("kit-documentation-governance-r2", "documentation-governance", "governance", "1.0.2", "1.0.2", "DOCUMENTATION-GOVERNANCE", ["Documentation governance", "Keep public behavior and durable records synchronized."], ["Governança da documentação", "Mantenha comportamento público e registros duráveis sincronizados."])
];
const guidedBySlug = new Map(kitGuided.map((item) => [item.slug, item]));
const kitLatestBase = kitBase.map((item) => guidedBySlug.get(item.slug) ?? item);
const kitLatestGovernance = guidedBySlug.get(kitGovernance.slug) ?? kitGovernance;
const kitIntegrity = revision("kit-package-integrity-r1", "package-integrity", "release", "1.0.2", "1.0.2", "PACKAGE-INTEGRITY", ["Package integrity", "Release manifests, checksums and maintainer approval."], ["Integridade do pacote", "Manifestos de release, checksums e aprovação do mantenedor."]);
const kitReference = [
  revision("kit-command-reference-r1", "command-reference", "reference", "1.0.2", "1.0.2", "COMMAND-REFERENCE", ["Command reference", "Every CLI command, AI workflow command, option and phxdk alias."], ["Referência de comandos", "Todos os comandos do CLI, comandos de fluxo com IA, opções e o alias phxdk."]),
  revision("kit-skills-reference-r1", "skills-reference", "reference", "1.0.2", "1.0.2", "SKILLS-REFERENCE", ["Skills reference", "Purpose, trigger and usage of every bundled Phoxia skill."], ["Referência de skills", "Objetivo, gatilho e uso de cada skill Phoxia incluída."]),
  revision("kit-profile-reference-r1", "profile-reference", "reference", "1.0.2", "1.0.2", "PROFILE-REFERENCE", ["Profile reference", "Exact defaults, skills, agents and boundaries for every profile."], ["Referência de perfis", "Padrões, skills, agentes e limites exatos de cada perfil."]),
  revision("kit-workflow-reference-r1", "workflow-reference", "reference", "1.0.2", "1.0.2", "WORKFLOW-REFERENCE", ["Workflow reference", "End-to-end project, feature, fix, review, docs, release and operations flows."], ["Referência de fluxos", "Fluxos completos de projeto, feature, correção, revisão, docs, release e operações."]),
  revision("kit-visual-fidelity-reference-r1", "visual-fidelity-reference", "reference", "1.0.2", "1.0.2", "VISUAL-FIDELITY-REFERENCE", ["Visual Fidelity reference", "References, contracts, screenshots, pixel diffs, accessibility and approval."], ["Referência de Fidelidade Visual", "Referências, contratos, screenshots, diffs de pixels, acessibilidade e aprovação."]),
  revision("kit-plugins-integrations-r1", "plugins-and-integrations", "reference", "1.0.2", "1.0.2", "PLUGINS-AND-INTEGRATIONS", ["Plugins and integrations", "Bundled plugins, external plugin policy, Ponytail, Superpowers and Playwright."], ["Plugins e integrações", "Plugins incluídos, política externa, Ponytail, Superpowers e Playwright."])
];

const auditlogBase = [
  revision("auditlog-installation-r1", "installation", "start", "0.1.0", "0.1.0", "INSTALLATION", ["Installation", "Add Auditlog and prepare its database table."], ["Instalação", "Adicione o Auditlog e prepare sua tabela no banco."]),
  revision("auditlog-quick-start-r1", "quick-start", "start", "0.1.0", "0.1.0", "QUICK-START", ["Quick Start", "Record and verify the first audit event."], ["Início rápido", "Registre e verifique o primeiro evento de auditoria."]),
  revision("auditlog-architecture-r1", "architecture", "architecture", "0.1.0", "0.1.0", "ARCHITECTURE", ["Architecture", "Request flow, background writer and ownership boundaries."], ["Arquitetura", "Fluxo da requisição, writer em background e limites de propriedade."]),
  revision("auditlog-events-and-macros-r1", "events-and-macros", "usage", "0.1.0", "0.1.0", "EVENTS-AND-MACROS", ["Events and macros", "Use audit!, audit_diff! and Auditable."], ["Eventos e macros", "Use audit!, audit_diff! e Auditable."]),
  revision("auditlog-configuration-r1", "configuration", "usage", "0.1.0", "0.1.0", "CONFIGURATION", ["Configuration", "Required fields, defaults and skipped paths."], ["Configuração", "Campos obrigatórios, padrões e caminhos ignorados."]),
  revision("auditlog-persistence-and-batching-r1", "persistence-and-batching", "operations", "0.1.0", "0.1.0", "PERSISTENCE-AND-BATCHING", ["Persistence and batching", "Append-oriented storage, batching and observability."], ["Persistência e batching", "Armazenamento append-oriented, batching e observabilidade."]),
  revision("auditlog-failures-and-security-r1", "failures-and-security", "operations", "0.1.0", "0.1.0", "FAILURES-AND-SECURITY", ["Failures and security", "Failure policy, access, retention and sensitive metadata."], ["Falhas e segurança", "Política de falhas, acesso, retenção e metadados sensíveis."]),
  revision("auditlog-api-reference-r1", "api-reference", "reference", "0.1.0", "0.1.0", "API-REFERENCE", ["API reference", "Public exports, compatibility and docs.rs."], ["Referência da API", "Exports públicos, compatibilidade e docs.rs."])
];

const groups = (entries: Array<[string, string, string, string, string]>) => entries.map(([id, color, en, pt, summary]) => ({ id, color, translations: { en: { label: en, summary }, "pt-BR": { label: pt, summary } } }));

const kit: ProductDocs = {
  slug: "kit", name: "Phoxia Kit", navName: "Kit", latestVersion: "1.0.2",
  groups: groups([
    ["start", "#f59e0b", "Get started", "Primeiros passos", "Install and configure the Kit."],
    ["workflows", "#8b5cf6", "Workflows", "Fluxos de trabalho", "Use the Kit in daily development."],
    ["architecture", "#3b82f6", "Architecture", "Arquitetura", "Understand profiles and composition."],
    ["governance", "#28c840", "Governance", "Governança", "Apply public project standards."],
    ["release", "#f97316", "Release", "Release", "Publish and verify releases."]
    ,["reference", "#ef4444", "Reference", "Referência", "Look up exact commands, skills and integration contracts."]
  ]),
  revisions: Object.fromEntries([...kitBase, kitGovernance, ...kitGuided, kitIntegrity, ...kitReference].map((item) => [item.id, item])),
  versions: [
    { version: "1.0.0", date: "2026-07-13", status: "archived", documents: kitBase.map(({ id }) => id) },
    { version: "1.0.1", date: "2026-07-14", status: "archived", documents: [...kitBase.map(({ id }) => id), kitGovernance.id] },
    { version: "1.0.2", date: "2026-07-14", status: "stable", documents: [...kitLatestBase.map(({ id }) => id), kitLatestGovernance.id, kitIntegrity.id, ...kitReference.map(({ id }) => id)] }
  ]
};

const auditlog: ProductDocs = {
  slug: "auditlog", name: "Phoxia Auditlog", navName: "Auditlog", latestVersion: "0.1.0",
  groups: groups([
    ["start", "#f59e0b", "Get started", "Primeiros passos", "Install and record the first event."],
    ["architecture", "#3b82f6", "Architecture", "Arquitetura", "Understand the request and writer flow."],
    ["usage", "#8b5cf6", "Usage", "Uso", "Configure and record audit events."],
    ["operations", "#28c840", "Operations", "Operações", "Operate persistence and failure policy."],
    ["reference", "#f97316", "Reference", "Referência", "Review the public API."]
  ]),
  revisions: Object.fromEntries(auditlogBase.map((item) => [item.id, item])),
  versions: [{ version: "0.1.0", date: "2026-06-27", status: "stable", documents: auditlogBase.map(({ id }) => id) }]
};

export const products: ProductDocs[] = [kit, auditlog];

for (const product of products) {
  if (product.latestVersion !== product.versions.at(-1)?.version) throw new Error(`stale latestVersion for ${product.slug}`);
  for (const release of product.versions) for (const id of release.documents) if (!product.revisions[id]) throw new Error(`unknown revision ${id}`);
}

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const getVersion = (product: string, version: string) => getProduct(product)?.versions.find((item) => item.version === version);
export const listDocuments = (product: string, version: string) => {
  const owner = getProduct(product), release = getVersion(product, version);
  return owner && release ? release.documents.map((id) => owner.revisions[id]!) : [];
};
export const getDocument = (product: string, version: string, slug: string) => listDocuments(product, version).find((item) => item.slug === slug);
export const docsHref = (product: string, version: string, article = "", locale: Locale = "en") => `${locale === "pt-BR" ? "/pt-BR" : ""}/${product}/${version}${article ? `/${article}` : ""}`;
export function productHref(targetProduct: string, locale: Locale): string {
  const product = getProduct(targetProduct);
  return product ? docsHref(product.slug, product.latestVersion, "", locale) : locale === "pt-BR" ? "/pt-BR" : "/";
}
export function versionHref(product: string, targetVersion: string, active: string, locale: Locale): string {
  return docsHref(product, targetVersion, active && getDocument(product, targetVersion, active) ? active : "", locale);
}
export function localeHref(pathname: string, locale: Locale): string {
  const unprefixed = pathname.replace(/^\/pt-BR(?=\/|$)/, "") || "/";
  return locale === "pt-BR" ? (unprefixed === "/" ? "/pt-BR" : `/pt-BR${unprefixed}`) : unprefixed;
}
export function parseDocsPath(pathname: string): DocsPath | undefined {
  const locale: Locale = pathname === "/pt-BR" || pathname.startsWith("/pt-BR/") ? "pt-BR" : "en";
  const segments = pathname.replace(/^\/pt-BR(?=\/|$)/, "").split("/").filter(Boolean);
  const [product, version, ...article] = segments;
  if (!product || !version || !getVersion(product, version)) return;
  return { locale, product, version, article: article.join("/") };
}
