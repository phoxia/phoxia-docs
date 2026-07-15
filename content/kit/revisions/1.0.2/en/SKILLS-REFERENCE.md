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

## Skill details

### phoxia-core-language

**Purpose:** Load concise guidance only for languages and frameworks detected in the repository.

**Use when:** Implementing, reviewing, debugging or optimizing stack-specific code.

**Boundary:** It does not install tools, convert the stack or replace repository instructions.

### phoxia-dev

**Purpose:** Plan, implement, debug, review, test or optimize software from repository evidence.

**Use when:** Delivering a feature, fix or technical assessment within the current request.

**Boundary:** Its mode does not broaden the user's scope or authority.

### phoxia-devkit

**Purpose:** Identify and coordinate the correct Phoxia workflow and supporting skills.

**Use when:** Starting or continuing setup, feature, fix, review, docs, operations, release or handoff work.

**Boundary:** Routing work never grants permission for unrelated changes, publishing or deployment.

### phoxia-docs

**Purpose:** Create and update system, data, operations, ADR, Feature Record and changelog documentation from evidence.

**Use when:** A durable record must be created, synchronized or checked for drift.

**Boundary:** It preserves approved decisions and reports drift instead of silently changing authority or governance.

### phoxia-handoff

**Purpose:** Record the objective, current state, decisions, files, verification, risks and exact next action.

**Use when:** Work pauses, changes owner or needs a durable continuation point.

**Boundary:** A handoff records useful state, not hidden reasoning, and does not claim unverified completion.

### phoxia-project

**Purpose:** Brainstorm, guide, bootstrap, synchronize, audit and document project-level work.

**Use when:** Scope, setup, data models, legal readiness or project-wide decisions are involved.

**Boundary:** Brainstorming produces a proposal; scaffolding begins only after the scope is approved.

### phoxia-release

**Purpose:** Analyze, prepare or verify an independent semantic release, including compatibility, migration and rollback.

**Use when:** A published contract or version may change.

**Boundary:** Analysis and preparation do not authorize tagging, publishing or deployment.

### phoxia-ui

**Purpose:** Turn approved Figma, HTML or screenshot evidence into a visual contract and screenshot verification.

**Use when:** Responsive behavior, accessibility or visual fidelity must be implemented or reviewed.

**Boundary:** Baselines require approved evidence and are not replaced merely to make a comparison pass.

### phoxia-open

**Purpose:** Maintain Phoxia standards, RFCs, Pulse events, contracts and open-source readiness.

**Use when:** The Phoxia profile or cross-domain open governance is explicitly in scope.

**Boundary:** It does not impose Phoxia product or open-source assumptions on other profiles.

### phoxia-specialist

**Purpose:** Configure or audit proprietary, internal, client-owned, source-available and dual-license projects.

**Use when:** Ownership, redistribution or commercial-use restrictions must be explicit.

**Boundary:** Restricted-source rules are not treated as open-source readiness.
