# Configuração do projeto

O trabalho do projeto ocorre dentro do Codex ou Claude, não por subcomandos de shell.

```text
$phoxia-devkit project init
$phoxia-devkit project adopt
$phoxia-devkit project sync
$phoxia-devkit project audit
```

O Claude usa `/phoxia-core:devkit`. O agente inspeciona instruções existentes e `.phoxia/project.yaml`, preserva texto do usuário, escolhe rigor proporcional e delega para as skills instaladas de projeto, documentação e legal. Use `project guide` quando a próxima etapa não estiver clara.
