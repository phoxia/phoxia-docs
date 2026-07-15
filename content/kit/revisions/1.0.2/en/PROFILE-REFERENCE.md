# Profile reference

A profile is a policy boundary, not a visual theme. It selects instructions, bundled plugins, skills, agents and default project metadata. Repository policy still wins.

## Profile matrix

| Profile | Default visibility | Default license model | Bundled plugin directories | Additional skill |
| --- | --- | --- | --- | --- |
| `personal` | unspecified | unspecified | `core` | none |
| `work` | private | unspecified | `core` | none |
| `phoxia` | public | open-source | `core`, `open` | `phoxia-open` |
| `specialist` | private | proprietary | `core`, `specialist` | `phoxia-specialist` |

All profiles include `phoxia-core-language`, `phoxia-dev`, `phoxia-devkit`, `phoxia-docs`, `phoxia-handoff`, `phoxia-project`, `phoxia-release` and `phoxia-ui`.

## Personal

Use `personal` for generic personal software development. It avoids guessing visibility and licensing. It includes the core plugin and the core architect, explorer, reviewer and security agents.

```bash Terminal
phxdk init --profile personal
```

## Work

Use `work` where employer, client, confidentiality and approved-tool rules are authoritative. It defaults visibility to private, does not assume open source, and does not import Phoxia product governance.

```bash Terminal
phxdk init --profile work --targets codex
```

> [!SECURITY] External MCP services and plugins in a work repository require the employer or client's privacy and security approval. The profile does not grant that approval.

## Phoxia

Use `phoxia` for public Phoxia ecosystem projects. It adds the open plugin, `phoxia-open`, the Phoxia architect and contract reviewer. It defaults to public/open-source and applies RFC, Pulse, contract, community and independent release requirements.

```bash Terminal
phxdk init --profile phoxia
```

## Specialist

Use `specialist` for proprietary, internal, client-owned, source-available or dual-license work that still needs Phoxia-grade engineering. It adds the specialist plugin, `phoxia-specialist`, a specialist architect and license reviewer. Initialization asks explicit licensing and authority questions.

```bash Terminal
phxdk init --profile specialist --owner "Example Company" --license-model proprietary
```

## Selecting installed and default profiles

`--profiles` belongs to user installation; `--profile` belongs to one repository.

```bash Terminal
phxdk install --profiles personal,work,phoxia
phxdk init --profile work
```

Authoritative installation can set a default only if that profile is also installed:

```bash Terminal
phxdk install --authoritative --profiles personal,work --default-profile work
```

## Layers and overlays

Layers add approved capabilities to a profile. An overlay may add profiles, layers, skills, agents and plugin policy, but cannot replace a public package path. Its manifest must match the base package and version, and it is activated through `PHOXIA_DEVKIT_OVERLAY`.

Use `--enable-layer` during user installation and `--layer` during project initialization. If a layer named `example` exists, `--enable-example` and `--example` are convenience aliases.
