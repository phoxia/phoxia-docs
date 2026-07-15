# Referência de fluxos

O fluxo do DevKit separa descoberta, decisões humanas, implementação, verificação e registros duráveis. Um comando de fluxo não amplia a autoridade além do pedido do usuário.

## Fluxo de projeto

1. `project guide` lê instruções e estado aprovado e identifica o menor passo pendente.
2. `project init` inicia o plano de um novo repositório; `project adopt` trata um existente.
3. O brainstorm esclarece problema, usuários, não objetivos, plataformas, dados, identidade, pagamentos, risco, custo, licença e design.
4. A aprovação humana seleciona escopo, stack, estratégia de repositório, modelo de dados, segurança e política de release.
5. O bootstrap cria somente setup, CI, testes, docs, arquivos comunitários e artefatos de schema aprovados.
6. `project sync` atualiza registros gerenciados somente quando hashes relevantes mudaram.
7. `project audit` verifica arquitetura, contratos, dados, segurança, privacidade, jurídico, UI e operações.

## Fluxo de feature e correção

`feature start` estabelece escopo, critérios de aceite, riscos e Feature Record para uma capacidade significativa. `feature continue` retoma trabalho com evidências. `feature review` verifica comportamento, contratos, documentação e testes.

`fix start` primeiro reproduz o problema e define um teste de regressão. `fix continue` testa hipóteses e corrige a causa raiz. `fix review` confirma que a reprodução sumiu e o comportamento adjacente continua íntegro.

```text Codex
$phoxia-devkit feature start documentação do auditlog
$phoxia-devkit feature continue
$phoxia-devkit feature review
```

## Fluxo de revisão

Escolha a revisão útil mais estreita. `review change` cobre correção e impacto contratual. Revisões dedicadas cobrem segurança, confiabilidade, privacidade, jurídico, licenciamento, acessibilidade, performance e arquitetura. `review full` combina superfícies relevantes, mas ainda separa evidência, confiança e decisões pendentes.

## Fluxo de documentação

`docs check` descobre drift. Use `docs adr` para decisão técnica local importante, `docs feature` para capacidade significativa e `docs rfc` para proposta entre domínios ou de governança. `docs data` mantém modelos, `docs operations` mantém runbooks, `docs changelog` registra mudanças ao usuário e `docs sync` alinha registros às evidências.

Decisões históricas aceitas são preservadas. Mudanças usam emenda ou registro substituto, nunca reescrita silenciosa.

## Fluxo de release

1. `release analyze` classifica o impacto público como sem release, patch, minor, major ou prerelease.
2. Uma pessoa aprova versão e escopo.
3. `release prepare` produz manifesto, notas, migrações, compatibilidade e rollback.
4. A automação aprovada do repositório publica.
5. `release verify` confere artefato publicado, checksums, instalação e documentação.

Antes de 1.0, correções normalmente incrementam patch e features ou breaking changes incrementam minor. A partir de 1.0, correção compatível é patch, feature compatível minor e contrato público incompatível major.

## Operações e handoff

`operate readiness` verifica telemetria, runbooks, backups, suporte e segurança. `operate incident` estrutura evidências da resposta. `operate backup` e `operate restore` exigem escopo explícito e aprovação humana. `operate cost` revisa custos.

Finalize uma sessão interrompida ou transferida com `handoff`. Ele registra a próxima ação e comandos exatos, não raciocínio oculto.
