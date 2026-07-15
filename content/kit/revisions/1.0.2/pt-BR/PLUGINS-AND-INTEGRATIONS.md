# Plugins e integrações

O Phoxia DevKit distingue plugins incluídos, plugins externos e dependências de teste do projeto. Cada categoria tem limites diferentes de instalação e confiança.

## Plugins Phoxia incluídos

O pacote npm contém três diretórios locais de plugin Claude:

| Plugin | Selecionado por | Conteúdo |
| --- | --- | --- |
| `phoxia-core` | todos os perfis | Skills principais e agentes de arquitetura, exploração, revisão e segurança. |
| `phoxia-open` | perfil `phoxia` | `phoxia-open`, arquiteto Phoxia e revisor de contratos. |
| `phoxia-specialist` | perfil `specialist` | `phoxia-specialist`, arquiteto specialist e revisor de licenças. |

Launchers Claude usam esses diretórios do pacote. O Codex recebe skills compatíveis em `~/.agents/skills` e definições de agentes convertidas na home do perfil. Nenhum download de rede é necessário para componentes incluídos depois que o pacote npm está disponível.

## Política de plugins externos

Plugins externos podem executar código, adicionar hooks, ferramentas, servidores MCP/LSP, telemetria e canais de atualização. Antes da aprovação, revise origem, manifesto, versão fixa, skills, agentes, permissões, código executado, telemetria, manutenção e rollback.

`phxdk install --external-plugins curated` aplica `policies/plugins.json` do pacote ou overlay ativo. `none` não seleciona nenhum. `--skip-plugin-install` evita chamar CLIs do host; `--strict-plugins` falha se uma instalação externa aprovada falhar.

```bash Terminal
phxdk install --external-plugins none
phxdk install --external-plugins curated --skip-plugin-install
phxdk install --external-plugins curated --strict-plugins
```

> [!NOTE] O pacote público DevKit 1.0.2 não possui `policies/plugins.json`. Portanto, sua seleção externa curated é vazia. Ele não instala Ponytail nem Superpowers.

## Ponytail

Ponytail é um plugin externo de simplificação de código que pode adicionar skills de implementação mínima e auditoria de complexidade. Não está incluído no Phoxia DevKit 1.0.2, não é exigido por perfil Phoxia e não é instalado pela política pública padrão.

Se uma organização aprovar Ponytail, adicione por uma política de overlay sob responsabilidade definida ou instale de modo independente pelo fluxo do host. Registre origem, versão exata e rollback. Estar no ambiente de um desenvolvedor não cria dependência do projeto.

## Superpowers

Superpowers é um plugin externo de workflows que pode adicionar skills de brainstorming, TDD, planejamento, debug, verificação e conclusão de branch. Não está incluído no Phoxia DevKit 1.0.2 nem é instalado pela política pública padrão.

As skills Phoxia funcionam sem Superpowers. Se ambos forem aprovados, as instruções do repositório definem a precedência. Não transforme uma skill externa em requisito de release sem registros e CI explícitos.

## Playwright

Playwright é uma dependência de automação de navegador e testes visuais, não um plugin do DevKit. O site do próprio DevKit pode usá-lo em seu workspace, e `$phoxia-ui` pode recomendá-lo quando o repositório já usa testes de screenshot web. Instalar o DevKit não instala Playwright ou navegadores globalmente.

Adicione Playwright somente ao repositório que precisa dele, fixe a versão no manifesto e instale navegadores pelo setup documentado. Verificação visual ainda exige baseline aprovado, viewport fixo e testes de acessibilidade separados.

## O que a instalação altera

A instalação normal grava em `~/.phoxia-devkit`, homes de perfil, `~/.claude/skills`, `~/.agents/skills` e launchers como `~/.local/bin/phoxia-devkit`. Ela preserva as homes normais do Claude e Codex, salvo seleção explícita do modo autoritativo.

O modo autoritativo faz backup e substitui superfícies de customização, grava a configuração externa selecionada e pode chamar `claude plugin` ou `codex plugin` somente para referências aprovadas. O uninstall remove apenas arquivos gerenciados registrados.
