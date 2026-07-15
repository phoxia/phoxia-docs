# Referência de perfis

Um perfil é um limite de política, não um tema visual. Ele seleciona instruções, plugins incluídos, skills, agentes e metadados padrão. A política do repositório continua prevalecendo.

## Matriz de perfis

| Perfil | Visibilidade padrão | Licença padrão | Diretórios de plugin incluídos | Skill adicional |
| --- | --- | --- | --- | --- |
| `personal` | não especificada | não especificada | `core` | nenhuma |
| `work` | privada | não especificada | `core` | nenhuma |
| `phoxia` | pública | open source | `core`, `open` | `phoxia-open` |
| `specialist` | privada | proprietária | `core`, `specialist` | `phoxia-specialist` |

Todos incluem `phoxia-core-language`, `phoxia-dev`, `phoxia-devkit`, `phoxia-docs`, `phoxia-handoff`, `phoxia-project`, `phoxia-release` e `phoxia-ui`.

## Personal

Use `personal` para desenvolvimento pessoal genérico. Ele não adivinha visibilidade ou licença e inclui o plugin core e agentes de arquitetura, exploração, revisão e segurança.

```bash Terminal
phxdk init --profile personal
```

## Work

Use `work` quando regras do empregador, cliente, confidencialidade e ferramentas aprovadas forem autoritativas. Ele usa visibilidade privada, não presume open source e não importa governança de produtos Phoxia.

```bash Terminal
phxdk init --profile work --targets codex
```

> [!SECURITY] Serviços MCP e plugins externos em um repositório de trabalho exigem aprovação de privacidade e segurança do empregador ou cliente. O perfil não concede essa aprovação.

## Phoxia

Use `phoxia` para projetos públicos do ecossistema Phoxia. Ele adiciona plugin open, `phoxia-open`, arquiteto Phoxia e revisor de contratos. Os padrões são público/open source, com requisitos de RFC, Pulse, contratos, comunidade e releases independentes.

```bash Terminal
phxdk init --profile phoxia
```

## Specialist

Use `specialist` para trabalho proprietário, interno, de cliente, source-available ou dual-license com engenharia Phoxia. Ele adiciona plugin specialist, `phoxia-specialist`, arquiteto specialist e revisor de licenças. O init faz perguntas explícitas sobre licença e autoridade.

```bash Terminal
phxdk init --profile specialist --owner "Empresa Exemplo" --license-model proprietary
```

## Perfis instalados e perfil padrão

`--profiles` pertence à instalação do usuário; `--profile` pertence a um repositório.

```bash Terminal
phxdk install --profiles personal,work,phoxia
phxdk init --profile work
```

A instalação autoritativa só pode definir como padrão um perfil que também foi instalado:

```bash Terminal
phxdk install --authoritative --profiles personal,work --default-profile work
```

## Layers e overlays

Layers adicionam capacidades aprovadas a um perfil. Um overlay pode adicionar perfis, layers, skills, agentes e política de plugins, mas não pode substituir um caminho do pacote público. O manifesto deve corresponder ao pacote base e versão, e a ativação usa `PHOXIA_DEVKIT_OVERLAY`.

Use `--enable-layer` na instalação do usuário e `--layer` no init do projeto. Se existir uma layer `example`, `--enable-example` e `--example` são aliases de conveniência.
