# Instalação

O instalador 1.0 é não destrutivo.

Ele não exclui nem substitui:

```text
~/.claude
~/.claude.json
~/.codex
```

O estado gerenciado fica em:

```text
~/.phoxia-devkit
```

Skills de usuário compatíveis com Codex são instaladas em:

```text
~/.agents/skills
```

Launchers POSIX são gravados em `~/.local/bin`. Launchers PowerShell são gravados em `~/.phoxia-devkit/bin`.

## Exemplos

```bash
./install-linux.sh --targets claude,codex --profiles all
phoxia-devkit doctor
phoxia-devkit status
```

Por padrão, os launchers mostram uma dica local estática. Ela não executa diagnóstico nem usa tokens de modelo. Desative com `--no-startup-hints`; defina o idioma determinístico do banner com `--locale pt-BR` ou outro locale, usando inglês como fallback.

O executável externo se limita a install, update, uninstall, restore, status e doctor do pacote instalado. O trabalho do projeto ocorre por `$phoxia-devkit` no Codex ou `/phoxia-core:devkit` no Claude.

## Desinstalar arquivos gerenciados

```bash
phoxia-devkit uninstall
```

Uninstall remove apenas diretórios de perfil, launchers e skills prefixadas gerenciados pela Phoxia. Ele não altera os homes normais do Claude ou Codex do usuário.
