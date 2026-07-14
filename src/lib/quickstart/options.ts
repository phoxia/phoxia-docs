export type Target = "all" | "claude" | "codex";
export type Profile = "personal" | "work" | "phoxia" | "specialist";
export type Mode = "add" | "update" | "replace";

export interface QuickStartOptions {
  targets?: Target;
  profile?: Profile;
  mode?: Mode;
  vendorSkills?: boolean;
  dryRun?: boolean;
}

export function buildCommand(options: QuickStartOptions = {}): string {
  if (options.targets && !["all", "claude", "codex"].includes(options.targets)) throw new Error("invalid targets");
  if (options.profile && !["personal", "work", "phoxia", "specialist"].includes(options.profile)) throw new Error("invalid profile");
  if (options.mode && !["add", "update", "replace"].includes(options.mode)) throw new Error("invalid mode");
  const args = ["npx @phoxia/devkit init"];
  if (options.targets && options.targets !== "all") args.push(`--targets ${options.targets}`);
  if (options.profile && options.profile !== "personal") args.push(`--profile ${options.profile}`);
  if (options.mode && options.mode !== "add") args.push(`--mode ${options.mode}`);
  if (options.vendorSkills) args.push("--vendor-skills");
  if (options.dryRun) args.push("--dry-run");
  return args.join(" ");
}
