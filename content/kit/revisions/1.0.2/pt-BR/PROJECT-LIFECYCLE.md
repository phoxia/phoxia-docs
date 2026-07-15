# Ciclo de vida do projeto

Use o workflow mais específico que corresponda à intenção atual. A aprovação humana permanece entre uma proposta e qualquer mudança material.

## Escolha um workflow

| Intenção | Comece com | Resultado esperado | Fluxo exato |
|---|---|---|---|
| Encontrar o próximo passo | `$phoxia-devkit project guide` | Próxima ação baseada em evidências | [Fluxo do projeto](/pt-BR/kit/1.0.2/workflow-reference#fluxo-de-projeto) |
| Entregar uma funcionalidade | `$phoxia-devkit feature start` | Escopo, registro, implementação e verificação | [Fluxo de feature e correção](/pt-BR/kit/1.0.2/workflow-reference#fluxo-de-feature-e-corre-o) |
| Corrigir um defeito | `$phoxia-devkit fix start` | Reprodução, teste de regressão e correção da causa raiz | [Fluxo de feature e correção](/pt-BR/kit/1.0.2/workflow-reference#fluxo-de-feature-e-corre-o) |
| Avaliar risco ou correção | `$phoxia-devkit review change` | Evidências, confiança e decisões pendentes | [Fluxo de revisão](/pt-BR/kit/1.0.2/workflow-reference#fluxo-de-revis-o) |
| Atualizar registros duráveis | `$phoxia-devkit docs check` | Documentação e registros alinhados às evidências | [Fluxo de documentação](/pt-BR/kit/1.0.2/workflow-reference#fluxo-de-documenta-o) |
| Preparar um release | `$phoxia-devkit release analyze` | Recomendação de versão, compatibilidade e rollback | [Fluxo de release](/pt-BR/kit/1.0.2/workflow-reference#fluxo-de-release) |
| Operar ou transferir trabalho | `$phoxia-devkit operate readiness` ou `handoff` | Evidência operacional ou estado durável de continuação | [Operações e handoff](/pt-BR/kit/1.0.2/workflow-reference#opera-es-e-handoff) |

## Brainstorm

Esclareça problema, usuários, valor, não objetivos, plataformas, dados, identidade, riscos, custo, licença e design. Produza brief, alternativas e riscos antes do scaffold.

## Decidir

Aprove escopo, stack, estratégia de repositório, modelo de dados, segurança e política de release.

## Bootstrap

Crie somente o setup, CI, testes, documentação, arquivos comunitários e artefatos de schema aprovados.

## Construir

Funcionalidades significativas usam Feature Record e implementação baseada em evidências.

## Sincronizar

Atualize registros gerenciados somente quando arquivos ou hashes relevantes mudarem.

## Release

Analise o impacto, obtenha aprovação humana, prepare rollout e use a automação aprovada para publicar.

## Operar

Mantenha telemetria, runbooks, backups, status de suporte e política de segurança.
