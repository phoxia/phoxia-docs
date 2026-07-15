# Overlays do DevKit

Um overlay pode adicionar perfis, layers, plugins e política local sem copiar ou substituir o código público do DevKit.

Defina `PHOXIA_DEVKIT_OVERLAY` como um diretório absoluto de overlay contendo `manifest.json`. O manifesto deve identificar o pacote público e sua versão compatível exata. Caminhos públicos existentes não podem ser sobrescritos. Referências de componentes do overlay resolvem localmente primeiro e depois podem reutilizar componentes públicos.

Essa variável de ambiente é uma interface interna de composição para wrappers do instalador. Instalar um overlay mantém seus arquivos no diretório `overlay/` do pacote instalado; isso não torna material privado público ou publicável. O DevKit público funciona sem overlay.
