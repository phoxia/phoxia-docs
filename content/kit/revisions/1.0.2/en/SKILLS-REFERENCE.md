# Skills reference

Skills are versioned instruction packages used by Claude Code and Codex. A profile selects the skills available to a project. Repository instructions and approved project records remain authoritative.

## Core skills

| Installed name | Purpose | Use it for |
| --- | --- | --- |
| `phoxia-core-language` | Loads only the language and framework guidance detected from repository evidence. | Implementation, review, debugging or optimization in a specific stack. |
| `phoxia-dev` | Runs evidence-based planning, implementation, debugging, review, testing and optimization. | Normal software delivery and correctness work. |
| `phoxia-devkit` | Routes greetings, project setup, feature/fix lifecycle, review, docs, operations, release, preferences and handoff. | Finding or coordinating the correct Phoxia workflow. |
| `phoxia-docs` | Creates system, data, operations, ADR, Feature Record and changelog documentation. | Durable records and documentation drift. |
| `phoxia-handoff` | Captures objective, state, decisions, files, tests, risks and exact next action. | Pausing or transferring work without losing context. |
| `phoxia-project` | Brainstorms, guides, bootstraps, synchronizes, audits and documents a project. | Project-level scope, models, legal readiness and setup. |
| `phoxia-release` | Analyzes, prepares or verifies an independent semantic release. | Version selection, compatibility, migration and rollback. |
| `phoxia-ui` | Converts Figma, HTML or screenshots into a visual contract and screenshot verification. | Visual fidelity, responsive UI and accessibility. |

The eight core skills are present in every profile.

## Profile-specific skills

| Installed name | Profile | Purpose |
| --- | --- | --- |
| `phoxia-open` | `phoxia` | Maintains Phoxia standards, RFCs, Pulse events, contracts and open-source readiness. |
| `phoxia-specialist` | `specialist` | Handles proprietary, internal, client-owned, source-available and dual-license ownership and distribution rules. |

`personal` and `work` add no profile-specific skill. `work` deliberately does not import Phoxia product or open-source assumptions.

## How invocation works

In Codex, invoke a skill by its installed `$name`. In Claude Code, the bundled core plugin exposes the equivalent namespaced command. Natural-language intent is also accepted when the host supports skill discovery.

```text Codex
$phoxia-dev plan the API change
$phoxia-ui contract design/reference.html
$phoxia-docs adr database ownership
```

```text Claude Code
/phoxia-core:dev plan the API change
/phoxia-core:ui contract design/reference.html
/phoxia-core:docs adr database ownership
```

The navigator is the recommended entry when you do not know the exact skill:

```text Codex
$phoxia-devkit project guide
```

```text Claude Code
/phoxia-core:devkit project guide
```

## phoxia-core-language routing

`phoxia-core-language` is one skill with selective reference guides, not dozens of always-loaded skills. It reads `common.md`, detects repository technology, and loads only matching guidance.

Its packaged guides cover Angular, ASP.NET, Bash/PowerShell, C, Clojure, C++, C#/.NET, Dart/Flutter, data and AI, Delphi/Object Pascal, Django/FastAPI, Docker/Kubernetes, Elixir/Erlang, embedded, F#, game development, Go, Haskell, HTML/CSS/Web, Java, Julia, Kotlin, Laravel, Lua, NestJS/Node, OCaml, PHP, Python, R, Rails, React/Next, Ruby, Rust, Scala, Solidity, Spring, SQL, Svelte/SvelteKit, Swift/Objective-C, Terraform, TypeScript/JavaScript, Vue/Nuxt and Zig.

> [!NOTE] A guide being packaged does not install that language, framework or toolchain. It only gives concise engineering guidance when the technology already appears in the repository.

## Global versus vendored skills

User installation places Claude skills under `~/.claude/skills` and Codex-compatible skills under `~/.agents/skills`. Project initialization reuses an identical global skill. `phxdk init --vendor-skills` forces a repository-local copy under `.claude/skills` and `.agents/skills`.

```bash Terminal
phxdk init --vendor-skills
```

Project sync can prune a redundant local copy only when it is identical to the global skill. A conflicting local copy is reported instead of silently replaced.
