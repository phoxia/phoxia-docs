# Plugins and integrations

Phoxia DevKit distinguishes bundled plugins, external plugins and project test dependencies. They have different installation and trust boundaries.

## Bundled Phoxia plugins

The npm package contains three local Claude plugin directories:

| Plugin | Selected by | Contents |
| --- | --- | --- |
| `phoxia-core` | every profile | Core skills plus architect, explorer, reviewer and security agents. |
| `phoxia-open` | `phoxia` profile | `phoxia-open`, Phoxia architect and contract reviewer. |
| `phoxia-specialist` | `specialist` profile | `phoxia-specialist`, specialist architect and license reviewer. |

Claude profile launchers use these packaged directories directly. Codex receives compatible skills under `~/.agents/skills` and converted agent definitions under the profile home. No network download is required for bundled components after the npm package is available.

## External plugin policy

External plugins may execute code, add hooks, tools, MCP/LSP servers, telemetry and update channels. Before approval, review origin, manifest, pinned version, skills, agents, permissions, executed code, telemetry, maintenance and rollback.

`phxdk install --external-plugins curated` applies `policies/plugins.json` from the active package or private overlay. `none` selects none. `--skip-plugin-install` avoids calling host plugin CLIs; `--strict-plugins` fails if an approved external installation fails.

```bash Terminal
phxdk install --external-plugins none
phxdk install --external-plugins curated --skip-plugin-install
phxdk install --external-plugins curated --strict-plugins
```

> [!NOTE] The public DevKit 1.0.2 package has no `policies/plugins.json`. Therefore its curated external selection is empty. It does not install Ponytail or Superpowers.

## Ponytail

Ponytail is an external coding-simplification plugin that can add minimal-implementation and complexity-audit skills. It is not bundled with Phoxia DevKit 1.0.2, not required by a Phoxia profile and not installed by the public package's default policy.

If an organization approves Ponytail, add it through an owned overlay plugin policy or install it independently using the host's documented plugin workflow. Record origin, exact version and rollback. Its presence in one developer's Codex or Claude environment does not mean a project depends on it.

## Superpowers

Superpowers is an external workflow plugin that can add brainstorming, TDD, planning, debugging, verification and branch-completion skills. It is not bundled with Phoxia DevKit 1.0.2 and is not installed by its public default policy.

Phoxia skills remain usable without Superpowers. If both are approved, repository instructions decide workflow precedence. Do not silently make an external skill a release requirement unless the project records and CI declare it.

## Playwright

Playwright is a browser automation and visual testing dependency, not a DevKit plugin. The DevKit's own website may use it in its site workspace, and `$phoxia-ui` may recommend it when the target repository already uses web screenshot tests. Installing DevKit does not globally install Playwright or browsers.

Add Playwright only in the repository that needs it, pin it in that repository's package manifest and install browser binaries through its documented setup. Visual verification still requires an approved baseline, fixed viewport and separate accessibility checks.

## What installation changes

Normal user installation writes under `~/.phoxia-devkit`, profile-specific homes, `~/.claude/skills`, `~/.agents/skills` and launchers such as `~/.local/bin/phoxia-devkit`. It preserves existing normal Claude and Codex homes unless authoritative mode is explicitly selected.

Authoritative mode backs up and replaces customization surfaces, writes the selected external plugin configuration, and may call `claude plugin` or `codex plugin` only for policy-approved external references. Uninstall removes only recorded managed files.
