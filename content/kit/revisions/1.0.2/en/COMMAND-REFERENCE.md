# Command reference

Phoxia DevKit has two command surfaces. The executable manages installation and repository files. The AI navigator coordinates engineering work inside Claude Code or Codex. They are intentionally different.

> [!NOTE] `phxdk` and `phoxia-devkit` are equivalent executable names in the npm package. `phxdk` is not an alias for the AI skill command `$phoxia-devkit`.

## Executable commands

Use either spelling in a terminal:

```bash Terminal
phoxia-devkit <command>
phxdk <command>
```

| Command | Short form | What it does |
| --- | --- | --- |
| `phoxia-devkit init` | `phxdk init` | Previews and configures a repository. |
| `phoxia-devkit install` | `phxdk install` | Installs profiles, launchers, skills and agents for the current user. |
| `phoxia-devkit update` | `phxdk update` | Reinstalls from a newer source package. An installed package cannot update itself. |
| `phoxia-devkit status` | `phxdk status` | Prints recorded installed state. |
| `phoxia-devkit doctor` | `phxdk doctor` | Validates package identity, profiles, skills and managed state. |
| `phoxia-devkit uninstall` | `phxdk uninstall` | Removes only files recorded as DevKit-managed. |
| `phoxia-devkit restore` | `phxdk restore` | Replaces current configuration from an explicit backup after confirmation. |

## init

`init` is the normal project entry point. It prints impact before writing and defaults to the current directory, the `personal` profile, both targets and additive mode.

```bash Terminal
phoxia-devkit init [options]
phxdk init [options]
```

| Option | Accepted value | Effect |
| --- | --- | --- |
| `--path` | directory | Selects the repository. Default: `.`. |
| `--profile` | `personal`, `work`, `phoxia`, `specialist` | Selects policy, skills, agents and defaults. |
| `--targets` | `all`, `claude`, `codex` | Selects generated AI surfaces. |
| `--layer` | installed layer, repeatable | Adds an available overlay layer. `--<layer>` is accepted as a convenience. |
| `--mode` | `add`, `update`, `replace` | Controls how managed project configuration is applied. |
| `--vendor-skills` | flag | Copies skills into the repository even when an identical global skill exists. |
| `--dry-run` | flag | Prints the complete impact and writes nothing. |
| `--yes` | flag | Applies the preview without an interactive prompt. |

Project metadata options are `--owner`, `--description`, `--company`, `--visibility`, `--license-model`, `--commercial-use`, `--redistribution`, `--technical-maintainer`, `--pull-request-approver`, `--commercial-authority` and `--documentation-visibility`. They become explicit project records; they are not guesses.

```bash Terminal
phxdk init --targets codex --profile work --mode update --vendor-skills
phxdk init --profile phoxia --dry-run
```

## install and update

Both commands accept the same options. `install` may use the source package currently being executed. `update` requires a newer source package and refuses self-update from `~/.phoxia-devkit/package`.

| Option | Effect |
| --- | --- |
| `--targets all|claude|codex` | Selects target applications. |
| `--profiles all|<csv>` | Selects installed profiles. |
| `--enable-layer <name>` | Installs an available layer. `--enable-<layer>` is an alias. |
| `--home <directory>` | Uses an alternate home for controlled testing or installation. |
| `--authoritative` | Backs up and replaces Claude/Codex customization surfaces. |
| `--default-profile <name>` | Sets the authoritative default profile. |
| `--default-layer <name>` | Adds an authoritative default layer. |
| `--external-plugins curated|none` | Applies the package or overlay external-plugin policy. |
| `--skip-plugin-install` | Records selection without calling external plugin CLIs. |
| `--strict-plugins` | Turns external-plugin installation warnings into a failure. |
| `--startup-hints`, `--no-startup-hints` | Enables or disables static launcher hints. |
| `--locale <locale>` | Selects deterministic hint language with English fallback. |
| `--yes` | Confirms authoritative replacement non-interactively. |

```bash Terminal
phxdk install --targets all --profiles personal,phoxia
phxdk update --targets codex --profiles all --external-plugins none
```

> [!DANGER] `--authoritative` replaces customization surfaces after creating a backup. Interactive use requires the exact confirmation phrase; automation requires `--yes`.

## status, doctor, uninstall and restore

```bash Terminal
phxdk status
phxdk doctor
phxdk uninstall
phxdk restore --backup ~/.phoxia-devkit-backups/authoritative-YYYYMMDD-HHMMSS.tar.gz
```

`status`, `doctor` and `uninstall` accept `--home`. `restore` requires `--backup`, accepts `--home`, and requires confirmation or `--yes`. Restore first makes a safety backup of the state it is replacing.

## AI navigator commands

In Codex use `$phoxia-devkit <command>`. In Claude Code use `/phoxia-core:devkit <command>`. These are conversational workflow commands, not terminal executables.

| Command | Purpose |
| --- | --- |
| `help` | Lists the supported workflow surface. |
| `status` | Summarizes repository state and the smallest unfinished next step. |
| `doctor` | Diagnoses DevKit/project drift from evidence. |
| `project guide` | Recovers project context and recommends the next action. |
| `project init` | Plans safe initialization. |
| `project adopt` | Brings an existing repository under managed project records. |
| `project sync` | Refreshes managed instructions and relevant state. |
| `project audit` | Reviews architecture, data, security, legal, UI and operations readiness. |
| `feature start`, `continue`, `review` | Opens, resumes or verifies a scoped capability and its Feature Record. |
| `fix start`, `continue`, `review` | Opens, resumes or verifies a bounded correction with regression evidence. |
| `review change` | Reviews correctness and public-contract impact. |
| `review security`, `reliability`, `privacy`, `legal`, `licensing`, `accessibility`, `performance`, `architecture`, `full` | Runs the named evidence-based risk review. |
| `docs check` | Audits documentation drift and required records. |
| `docs adr`, `feature`, `rfc`, `data`, `operations`, `changelog`, `sync` | Creates or synchronizes the named durable documentation. |
| `release analyze`, `prepare`, `verify` | Recommends a version, prepares approved artifacts or verifies a release. |
| `operate readiness`, `incident`, `backup`, `restore`, `cost` | Handles operational readiness and recovery planning. |
| `preferences show`, `set`, `reset` | Reads or changes DevKit assistance preferences. |
| `mode guided`, `direct` | Selects more guided or more direct collaboration. |
| `handoff` | Records objective, state, decisions, files, tests, risks and exact next action. |

```text Codex
$phoxia-devkit feature start versioned documentation
$phoxia-devkit review accessibility
$phoxia-devkit release analyze
```

```text Claude Code
/phoxia-core:devkit feature start versioned documentation
/phoxia-core:devkit review accessibility
/phoxia-core:devkit release analyze
```
