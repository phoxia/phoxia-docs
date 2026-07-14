export type Target = "all" | "claude" | "codex";
export type Profile = "all" | "personal" | "work" | "phoxia" | "specialist";
export type DefaultProfile = Exclude<Profile, "all">;

export interface QuickStartOptions {
  targets?: Target;
  profiles?: Profile;
  defaultProfile?: DefaultProfile;
  startupHints?: boolean;
  locale?: "en" | "pt-BR";
}

const choices = {
  targets: ["all", "claude", "codex"],
  profiles: ["all", "personal", "work", "phoxia", "specialist"],
  defaultProfile: ["personal", "work", "phoxia", "specialist"],
  locale: ["en", "pt-BR"]
} as const;

export function buildCommand(options: QuickStartOptions): string {
  for (const [key, allowed] of Object.entries(choices)) {
    const value = options[key as keyof QuickStartOptions];
    if (value !== undefined && !allowed.includes(value as never)) throw new Error(`invalid ${key}`);
  }
  if (options.startupHints !== undefined && typeof options.startupHints !== "boolean") throw new Error("invalid startupHints");
  if (options.defaultProfile && options.profiles && options.profiles !== "all" && options.defaultProfile !== options.profiles) throw new Error("invalid defaultProfile");
  const args = ["npx phoxia-devkit init"];
  if (options.targets && options.targets !== "all") args.push(`--targets ${options.targets}`);
  if (options.profiles && options.profiles !== "all") args.push(`--profiles ${options.profiles}`);
  if (options.defaultProfile && options.defaultProfile !== "personal") args.push(`--default-profile ${options.defaultProfile}`);
  if (options.startupHints !== undefined) args.push(options.startupHints ? "--startup-hints" : "--no-startup-hints");
  if (options.locale && options.locale !== "en") args.push(`--locale ${options.locale}`);
  return args.join(" ");
}
