# Arquitetura multiagente

## Fonte de verdade

O pacote mantém um conjunto de fluxos de engenharia e gera adaptadores específicos por destino durante a instalação ou inicialização do projeto.

```text
manifestos de perfil
skills e referências
definições de agentes Claude
        ↓
plugins e skills de projeto do Claude Code
AGENTS.md, Agent Skills e agentes TOML do Codex
```

## Perfis

Um perfil define instruções permanentes, plugins, skills, agentes e valores padrão de classificação do projeto.

Os perfis públicos são Personal, Work, Phoxia e Specialist.

## Instalação do usuário

O instalador cria homes isolados em `~/.phoxia-devkit/profiles` e launchers que definem `CLAUDE_CONFIG_DIR` ou `CODEX_HOME`. Homes padrão existentes não são substituídos.

## Instalação do projeto

`project init` grava apenas um bloco gerenciado marcado em `CLAUDE.md` e `AGENTS.md`. O texto fora do bloco continua pertencendo ao repositório.

Skills selecionadas são vendorizadas em `.claude/skills` e `.agents/skills`. Agentes Claude são gravados em `.claude/agents`; agentes Codex são convertidos para `.codex/agents/*.toml`.

## Instalação do workspace

`workspace init --recursive` detecta raízes Git aninhadas e configura cada repositório de forma independente. Isso é necessário quando a pasta pai não é a raiz Git usada por um agente.

## Extensibilidade

Comportamento privado ou específico de uma organização é empacotado como um manifesto de layer. Uma layer pode adicionar instruções, plugin Claude, skills e agentes sem alterar o núcleo público.
