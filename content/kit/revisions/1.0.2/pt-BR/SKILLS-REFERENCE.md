# Referência de skills

Skills são pacotes versionados de instruções usados pelo Claude Code e Codex. Um perfil seleciona as skills disponíveis ao projeto. Instruções do repositório e registros aprovados continuam autoritativos.

## Skills principais

| Nome instalado | Objetivo | Use para |
| --- | --- | --- |
| `phoxia-core-language` | Carrega somente a orientação de linguagem e framework detectada nas evidências do repositório. | Implementação, revisão, debug ou otimização em uma stack específica. |
| `phoxia-dev` | Executa planejamento, implementação, debug, revisão, testes e otimização baseados em evidências. | Entrega normal de software e correção. |
| `phoxia-devkit` | Roteia setup, ciclo de feature/fix, revisão, docs, operações, release, preferências e handoff. | Encontrar ou coordenar o fluxo Phoxia correto. |
| `phoxia-docs` | Cria documentação de sistema, dados, operações, ADR, Feature Record e changelog. | Registros duráveis e drift documental. |
| `phoxia-handoff` | Registra objetivo, estado, decisões, arquivos, testes, riscos e próxima ação exata. | Pausar ou transferir trabalho sem perder contexto. |
| `phoxia-project` | Faz brainstorm, guia, bootstrap, sincroniza, audita e documenta um projeto. | Escopo, modelos, prontidão jurídica e setup do projeto. |
| `phoxia-release` | Analisa, prepara ou verifica uma release semântica independente. | Seleção de versão, compatibilidade, migração e rollback. |
| `phoxia-ui` | Converte Figma, HTML ou screenshots em contrato visual e verificação por screenshot. | Fidelidade visual, UI responsiva e acessibilidade. |

As oito skills principais estão presentes em todos os perfis.

## Skills específicas de perfil

| Nome instalado | Perfil | Objetivo |
| --- | --- | --- |
| `phoxia-open` | `phoxia` | Mantém padrões Phoxia, RFCs, eventos Pulse, contratos e prontidão open source. |
| `phoxia-specialist` | `specialist` | Trata regras de propriedade e distribuição proprietária, interna, de cliente, source-available e dual-license. |

`personal` e `work` não adicionam skill específica. `work` não importa suposições de produto Phoxia ou open source.

## Como invocar

No Codex, invoque uma skill pelo `$nome` instalado. No Claude Code, o plugin core incluído expõe o comando equivalente com namespace. Intenção em linguagem natural também funciona quando o host oferece descoberta de skills.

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

Quando não souber a skill exata, use o navegador:

```text Codex
$phoxia-devkit project guide
```

```text Claude Code
/phoxia-core:devkit project guide
```

## Roteamento do phoxia-core-language

`phoxia-core-language` é uma skill com guias seletivos, não dezenas de skills sempre carregadas. Ela lê `common.md`, detecta a tecnologia do repositório e carrega somente a orientação correspondente.

Os guias incluídos cobrem Angular, ASP.NET, Bash/PowerShell, C, Clojure, C++, C#/.NET, Dart/Flutter, dados e IA, Delphi/Object Pascal, Django/FastAPI, Docker/Kubernetes, Elixir/Erlang, embedded, F#, desenvolvimento de jogos, Go, Haskell, HTML/CSS/Web, Java, Julia, Kotlin, Laravel, Lua, NestJS/Node, OCaml, PHP, Python, R, Rails, React/Next, Ruby, Rust, Scala, Solidity, Spring, SQL, Svelte/SvelteKit, Swift/Objective-C, Terraform, TypeScript/JavaScript, Vue/Nuxt e Zig.

> [!NOTE] Um guia estar incluído não instala linguagem, framework ou toolchain. Ele apenas orienta quando a tecnologia já aparece no repositório.

## Skills globais e vendorizadas

A instalação do usuário coloca skills Claude em `~/.claude/skills` e skills compatíveis com Codex em `~/.agents/skills`. O init reutiliza uma skill global idêntica. `phxdk init --vendor-skills` força uma cópia local em `.claude/skills` e `.agents/skills`.

```bash Terminal
phxdk init --vendor-skills
```

O sync pode remover uma cópia local redundante somente quando ela é idêntica à global. Uma cópia conflitante é reportada, nunca substituída silenciosamente.
