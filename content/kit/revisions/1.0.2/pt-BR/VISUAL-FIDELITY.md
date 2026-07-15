# Fidelidade visual

Use este workflow quando uma referência real de design precisa se tornar uma interface verificada. O resultado é evidência, não uma afirmação subjetiva de que duas telas parecem próximas.

## Siga a cadeia de evidências

| Etapa | O que acontece | Resultado |
|---|---|---|
| Referência | Registre o Figma, HTML ou screenshot aprovado e seu hash. | Evidência de design imutável |
| Contrato | Registre viewport, fontes, tokens, dimensões, assets, interações, estados e acessibilidade. | `design/VISUAL-CONTRACT.md` |
| Implementar | Construa somente o comportamento aprovado usando as convenções do repositório. | Mudança de UI revisável |
| Comparar | Renderize baseline e implementação no mesmo viewport e produza o pixel diff. | Baseline, atual e diff |
| Aprovar | Uma pessoa revisa as diferenças antes de alterar a baseline. | Evidência de aprovação |

## Limites

Não substitua uma baseline apenas para fazer o CI passar. Não chame mockups alternativos de regressão visual. Para arquivos, limites e verificações responsivas exatas, consulte a [referência de Fidelidade Visual](/pt-BR/kit/1.0.2/visual-fidelity-reference).
