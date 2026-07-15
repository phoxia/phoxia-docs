# Padrão de documentação

Arquivos mínimos do projeto:

```text
CLAUDE.md
PROJECT.yaml
CHANGELOG.md
docs/
  SYSTEM.md
  DATA.md
  OPERATIONS.md
  UX.md
  LEGAL.md
  records/
```

Projetos Phoxia também têm `AGENTS.md` e `phoxia.project.yaml`.

`DATA.md` mantém ER em Mermaid, DBML, dicionário, propriedade, campos, relações, índices, restrições, classificação, retenção e divergência do schema.

Migrações são o histórico normativo. Os metadados do ORM são a implementação declarada. O banco implantado é a realidade observada.

`OPERATIONS.md` mantém SLOs, telemetria, saúde, alertas, backup, modos degradados e rollback.

`LEGAL.md` acompanha mercados, dados pessoais, menores, publicidade, consentimento e prontidão dos Termos e da Política de Privacidade.
