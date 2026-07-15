# Governança da documentação

| Aplica-se quando | Produz | Responsável ou aprovador | Concluído quando |
|---|---|---|---|
| Comportamento público, workflow, rota, comando ou compatibilidade muda. | Docs públicas atualizadas, entrada no changelog e o registro durável correto. | Mantenedor do repositório e responsável pelo contrato público. | Links, exemplos, metadados de versão e testes relevantes concordam. |

## Escolha o registro durável

- Use Feature Record para uma funcionalidade significativa e seus fluxos, falhas, testes e rollout.
- Use ADR para uma decisão técnica local importante.
- Analise uma RFC quando uma decisão cruzar produtos, domínios, ownership ou limites de governança.

## Mantenha as evidências sincronizadas

A documentação muda junto com o comportamento que descreve. Instruções gerenciadas identificam os gatilhos de cada repositório. Preserve texto do usuário fora de blocos gerenciados e revise inglês e português juntos quando ambos forem publicados.

Consulte a [referência de skills](/pt-BR/kit/1.0.2/skills-reference) para o pacote responsável e a [referência de workflows](/pt-BR/kit/1.0.2/workflow-reference) para a sequência exata.
