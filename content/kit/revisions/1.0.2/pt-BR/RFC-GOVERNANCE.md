# Governança de RFC, ADR e Feature Record

| Aplica-se quando | Produz | Responsável ou aprovador | Concluído quando |
|---|---|---|---|
| Uma decisão durável ou funcionalidade significativa precisa ser registrada. | Uma RFC, ADR ou Feature Record selecionada pelo escopo. | A autoridade nomeada pelos repositórios afetados. | Identidade, status, traduções, locks e evidência de implementação concordam. |

## Escolha o registro

| Escopo | Registro |
|---|---|
| Decisão entre domínios, plataforma, ownership, segurança, privacidade ou governança | Análise de RFC |
| Decisão técnica local importante | ADR |
| Funcionalidade significativa com fluxos, falhas, testes e rollout | Feature Record |

## Preserve identidade e histórico

Drafts de RFC têm slug e não têm número. Uma RFC aceita recebe o próximo número e identidade imutável. Infraestrutura é classificada pelo escopo, não como um quarto tipo de registro.

Inglês é canônico. Português é uma tradução aprovada. Revise ambos uma vez, copie os arquivos aceitos exatos e armazene locks SHA-256. Use amendment para esclarecimento compatível e RFC superseding para mudança normativa material.

Consulte a [referência de skills](/pt-BR/kit/1.0.2/skills-reference) para o pacote responsável e a [referência de workflows](/pt-BR/kit/1.0.2/workflow-reference) para a sequência exata.
