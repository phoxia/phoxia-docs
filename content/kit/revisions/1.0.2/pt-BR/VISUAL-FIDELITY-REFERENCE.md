# Referência de Fidelidade Visual

Fidelidade Visual transforma um frame Figma, HTML isolado ou screenshot aprovado em contrato de implementação testável. Não significa escolher depois qualquer resultado que pareça aceitável.

## Conjunto de evidências

Guarde as evidências aprovadas em caminhos previsíveis:

```text Arquivos
design/reference.html
design/VISUAL-CONTRACT.md
design/screenshots/
design/assets/
design/tokens.json
```

Registre caminho ou URL da fonte, hash, data de aprovação, responsável e escopo. O hash prova qual arquivo local foi usado, mas a aprovação continua sendo uma decisão humana separada.

## Contrato visual

O contrato registra:

| Área | Evidência obrigatória |
| --- | --- |
| Viewports | Largura, altura, pixel ratio e navegador exatos em desktop, tablet e mobile. |
| Tipografia | Arquivos, família, peso, tamanho, line-height, espaçamento e fallback. |
| Layout | Containers, grid, gaps, padding, alinhamento, regiões sticky e overflow. |
| Cor | Fundo, superfícies, texto, bordas, acentos, estados semânticos e tema escuro. |
| Assets | Fonte, dimensões, corte, proporção, texto alternativo e licença. |
| Interação | Hover, foco, pressionado, expandido, loading, vazio, erro e sucesso. |
| Responsividade | Breakpoints, reflow, conteúdo oculto, drawers, alvos de toque e safe areas. |
| Acessibilidade | Hierarquia, landmarks, nomes, contraste, teclado, restauração de foco e movimento reduzido. |

Nomes de tokens pertencem a `design/tokens.json`; seletores específicos não. Se um valor for inferido, marque como inferência e indique confiança.

## Fluxo do contrato

Use a skill de UI antes de implementar:

```text Codex
$phoxia-ui contract design/reference.html
```

```text Claude Code
/phoxia-core:ui contract design/reference.html
```

Implemente o contrato aprovado e deixe cada desvio explícito. Não substitua um design existente só porque o padrão de uma biblioteca é mais fácil.

## Verificação por screenshot

Renderize baseline e versão atual com o mesmo viewport, navegador, tema, dados, fontes e estado de animação. Produza baseline aprovado, render atual e diff de pixels.

```text Codex
$phoxia-ui visual-test design/VISUAL-CONTRACT.md
```

O teste deve ter espera determinística, dados estáveis, assets locais e tolerância documentada. Desative movimento na captura, salvo quando ele próprio for o contrato testado.

> [!WARNING] Atualizar o baseline apenas para fazer o CI passar descarta o sinal de aprovação. Uma mudança exige revisão visual e nova aprovação.

## Verificação de acessibilidade

Similaridade de pixels não verifica semântica. Teste teclado, foco, nomes acessíveis, landmarks, headings e contraste separadamente. Controles mobile precisam de alvo mínimo de 44 por 44 pixels CSS. Drawers restauram foco ao botão e fecham com Escape.

```text Codex
$phoxia-ui accessibility
```

## HTML de referência e assets externos

Trate HTML isolado como evidência, não como código de produção executável. Audite scripts, fontes remotas, tracking, comandos placeholder e controles inacessíveis antes de converter para componentes nativos. Copie apenas assets aprovados com proveniência; prefira assets locais estáticos.

## Design systems compartilhados

Quando vários frontends Phoxia repetirem tokens e componentes, crie um `phoxia-ui` versionado separadamente com tokens, componentes, contratos de acessibilidade, documentação, migração e baselines. Não extraia um pacote compartilhado a partir de um único uso especulativo.
