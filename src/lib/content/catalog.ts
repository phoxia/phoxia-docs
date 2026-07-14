export interface ArticleMeta {
  slug: string;
  locale: "en";
  title: string;
  description: string;
  source: string;
}

export const articles: ArticleMeta[] = [
  { slug: "documentation-standard", locale: "en", title: "Documentation standard", description: "Required project documentation and sources of truth.", source: "content/en/kit/DOCUMENTATION-STANDARD.md" },
  { slug: "failure-abuse-recovery", locale: "en", title: "Failure, abuse and recovery", description: "Failure and abuse analysis for significant features.", source: "content/en/kit/FAILURE-ABUSE-RECOVERY.md" },
  { slug: "global-legal-readiness", locale: "en", title: "Global legal readiness", description: "Engineering checklist for privacy, minors, advertising and identity.", source: "content/en/kit/GLOBAL-LEGAL-READINESS.md" },
  { slug: "how-to-use-skills", locale: "en", title: "Skills", description: "Portable Phoxia skill names and usage.", source: "content/en/kit/HOW-TO-USE-SKILLS.md" },
  { slug: "installation", locale: "en", title: "Installation", description: "Non-destructive DevKit installation and launcher behavior.", source: "content/en/kit/INSTALLATION.md" },
  { slug: "multi-agent-architecture", locale: "en", title: "Multi-agent architecture", description: "Source-of-truth, profile and workspace installation model.", source: "content/en/kit/MULTI-AGENT-ARCHITECTURE.md" },
  { slug: "overlays", locale: "en", title: "DevKit overlays", description: "Private overlay composition without replacing public source.", source: "content/en/kit/OVERLAYS.md" },
  { slug: "profiles", locale: "en", title: "Profiles", description: "Personal, Work, Phoxia and Specialist profile boundaries.", source: "content/en/kit/PROFILES.md" },
  { slug: "project-configuration", locale: "en", title: "Project configuration", description: "Project initialization, adoption, synchronization and audit.", source: "content/en/kit/PROJECT-CONFIGURATION.md" },
  { slug: "project-lifecycle", locale: "en", title: "Project lifecycle", description: "Phoxia workflow from brainstorming through operation.", source: "content/en/kit/PROJECT-LIFECYCLE.md" },
  { slug: "project-naming", locale: "en", title: "Naming", description: "Preferred application, package and product-page names.", source: "content/en/kit/PROJECT-NAMING.md" },
  { slug: "release-versioning", locale: "en", title: "Release and versioning policy", description: "Independent semantic versions and release channels.", source: "content/en/kit/RELEASE-VERSIONING.md" },
  { slug: "rfc-governance", locale: "en", title: "RFC, ADR and Feature Record governance", description: "Decision record scope, identity and translation rules.", source: "content/en/kit/RFC-GOVERNANCE.md" },
  { slug: "technology-decision-matrix", locale: "en", title: "Technology decision matrix", description: "Strong technology defaults by workload.", source: "content/en/kit/TECHNOLOGY-DECISION-MATRIX.md" },
  { slug: "visual-fidelity", locale: "en", title: "Visual fidelity", description: "Design references, visual contracts and regression baselines.", source: "content/en/kit/VISUAL-FIDELITY.md" },
];
