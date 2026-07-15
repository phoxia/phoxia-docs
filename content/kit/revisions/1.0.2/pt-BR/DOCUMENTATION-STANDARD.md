# Padrão de documentação

| Aplica-se quando | Produz | Responsável ou aprovador | Concluído quando |
|---|---|---|---|
| Um projeto precisa de documentação durável de sistema, dados, operações, UX, legal ou decisões. | Os arquivos mínimos e registros de domínio baseados em evidência. | Mantenedor do repositório e responsáveis nomeados pelos domínios. | Links, modelos, exemplos e comportamento implantado concordam. |

## Documentação mínima do projeto

```text
CLAUDE.md
AGENTS.md
.phoxia/project.yaml
CHANGELOG.md
docs/
  SYSTEM.md
  DATA.md
  OPERATIONS.md
  UX.md
  LEGAL.md
  records/
```

## O que cada registro mantém

`DATA.md` mantém modelos, ownership, campos, relações, índices, constraints, classificação, retenção e schema drift. Migrações são o histórico normativo, metadados do ORM são a implementação declarada e o banco implantado é a realidade observada.

`OPERATIONS.md` mantém SLOs, telemetria, health, alertas, backup, modos degradados e rollback. `LEGAL.md` acompanha mercados, dados pessoais, menores, anúncios, consentimento e prontidão de Terms e Privacy.

Consulte a [referência de skills](/pt-BR/kit/1.0.2/skills-reference) para o pacote responsável e a [referência de workflows](/pt-BR/kit/1.0.2/workflow-reference) para a sequência exata.
