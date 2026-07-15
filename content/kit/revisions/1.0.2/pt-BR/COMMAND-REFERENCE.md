# Referência de comandos

O Phoxia DevKit tem duas superfícies de comandos. O executável gerencia instalação e arquivos do repositório. O navegador com IA coordena o trabalho de engenharia no Claude Code ou Codex. Elas são diferentes de propósito.

> [!NOTE] `phxdk` e `phoxia-devkit` são nomes equivalentes do executável no pacote npm. `phxdk` não é um alias do comando de skill `$phoxia-devkit`.

## Comandos do executável

Use qualquer uma das formas no terminal:

```bash Terminal
phoxia-devkit <comando>
phxdk <comando>
```

| Comando | Forma curta | O que faz |
| --- | --- | --- |
| `phoxia-devkit init` | `phxdk init` | Exibe o preview e configura um repositório. |
| `phoxia-devkit install` | `phxdk install` | Instala perfis, launchers, skills e agentes para o usuário atual. |
| `phoxia-devkit update` | `phxdk update` | Reinstala a partir de um pacote fonte mais novo. O pacote instalado não atualiza a si mesmo. |
| `phoxia-devkit status` | `phxdk status` | Exibe o estado instalado registrado. |
| `phoxia-devkit doctor` | `phxdk doctor` | Valida identidade do pacote, perfis, skills e estado gerenciado. |
| `phoxia-devkit uninstall` | `phxdk uninstall` | Remove somente arquivos registrados como gerenciados pelo DevKit. |
| `phoxia-devkit restore` | `phxdk restore` | Substitui a configuração atual por um backup explícito após confirmação. |

## init

`init` é a entrada normal de projeto. Ele mostra o impacto antes de escrever e usa por padrão o diretório atual, perfil `personal`, ambos os targets e modo aditivo.

```bash Terminal
phoxia-devkit init [opções]
phxdk init [opções]
```

| Opção | Valor aceito | Efeito |
| --- | --- | --- |
| `--path` | diretório | Seleciona o repositório. Padrão: `.`. |
| `--profile` | `personal`, `work`, `phoxia`, `specialist` | Seleciona políticas, skills, agentes e padrões. |
| `--targets` | `all`, `claude`, `codex` | Seleciona as superfícies de IA geradas. |
| `--layer` | layer instalada, repetível | Adiciona uma layer de overlay disponível. `--<layer>` é aceito como conveniência. |
| `--mode` | `add`, `update`, `replace` | Controla como a configuração gerenciada é aplicada. |
| `--vendor-skills` | flag | Copia skills para o repositório mesmo quando existe uma skill global idêntica. |
| `--dry-run` | flag | Exibe todo o impacto e não grava nada. |
| `--yes` | flag | Aplica o preview sem prompt interativo. |

As opções de metadados são `--owner`, `--description`, `--company`, `--visibility`, `--license-model`, `--commercial-use`, `--redistribution`, `--technical-maintainer`, `--pull-request-approver`, `--commercial-authority` e `--documentation-visibility`. Elas viram registros explícitos do projeto; não são inferências.

```bash Terminal
phxdk init --targets codex --profile work --mode update --vendor-skills
phxdk init --profile phoxia --dry-run
```

## install e update

Os dois comandos aceitam as mesmas opções. `install` pode usar o pacote fonte em execução. `update` exige um pacote fonte mais novo e recusa autoatualização a partir de `~/.phoxia-devkit/package`.

| Opção | Efeito |
| --- | --- |
| `--targets all|claude|codex` | Seleciona as aplicações alvo. |
| `--profiles all|<csv>` | Seleciona os perfis instalados. |
| `--enable-layer <nome>` | Instala uma layer disponível. `--enable-<layer>` é um alias. |
| `--home <diretório>` | Usa uma home alternativa para teste controlado ou instalação. |
| `--authoritative` | Faz backup e substitui superfícies de customização do Claude/Codex. |
| `--default-profile <nome>` | Define o perfil padrão autoritativo. |
| `--default-layer <nome>` | Adiciona uma layer padrão autoritativa. |
| `--external-plugins curated|none` | Aplica a política de plugins externos do pacote ou overlay. |
| `--skip-plugin-install` | Registra a seleção sem chamar CLIs externas de plugins. |
| `--strict-plugins` | Transforma avisos de instalação externa em falha. |
| `--startup-hints`, `--no-startup-hints` | Ativa ou desativa dicas estáticas dos launchers. |
| `--locale <locale>` | Seleciona o idioma determinístico das dicas, com fallback em inglês. |
| `--yes` | Confirma substituição autoritativa de modo não interativo. |

```bash Terminal
phxdk install --targets all --profiles personal,phoxia
phxdk update --targets codex --profiles all --external-plugins none
```

> [!DANGER] `--authoritative` substitui superfícies de customização após criar backup. O uso interativo exige a frase exata de confirmação; automação exige `--yes`.

## status, doctor, uninstall e restore

```bash Terminal
phxdk status
phxdk doctor
phxdk uninstall
phxdk restore --backup ~/.phoxia-devkit-backups/authoritative-AAAAMMDD-HHMMSS.tar.gz
```

`status`, `doctor` e `uninstall` aceitam `--home`. `restore` exige `--backup`, aceita `--home` e requer confirmação ou `--yes`. Antes de restaurar, ele cria um backup de segurança do estado que será substituído.

## Comandos do navegador com IA

No Codex use `$phoxia-devkit <comando>`. No Claude Code use `/phoxia-core:devkit <comando>`. São comandos conversacionais de fluxo, não executáveis do terminal.

| Comando | Objetivo |
| --- | --- |
| `help` | Lista a superfície de fluxos suportada. |
| `status` | Resume o estado do repositório e o menor próximo passo pendente. |
| `doctor` | Diagnostica drift do DevKit/projeto a partir de evidências. |
| `project guide` | Recupera contexto e recomenda a próxima ação. |
| `project init` | Planeja uma inicialização segura. |
| `project adopt` | Traz um repositório existente para os registros gerenciados. |
| `project sync` | Atualiza instruções gerenciadas e estado relevante. |
| `project audit` | Revisa arquitetura, dados, segurança, jurídico, UI e operações. |
| `feature start`, `continue`, `review` | Abre, retoma ou verifica uma capacidade e seu Feature Record. |
| `fix start`, `continue`, `review` | Abre, retoma ou verifica uma correção limitada com evidência de regressão. |
| `review change` | Revisa correção e impacto no contrato público. |
| `review security`, `reliability`, `privacy`, `legal`, `licensing`, `accessibility`, `performance`, `architecture`, `full` | Executa a revisão de risco indicada com evidências. |
| `docs check` | Audita drift e registros obrigatórios. |
| `docs adr`, `feature`, `rfc`, `data`, `operations`, `changelog`, `sync` | Cria ou sincroniza a documentação durável indicada. |
| `release analyze`, `prepare`, `verify` | Recomenda versão, prepara artefatos aprovados ou verifica a release. |
| `operate readiness`, `incident`, `backup`, `restore`, `cost` | Cuida de prontidão operacional e recuperação. |
| `preferences show`, `set`, `reset` | Lê ou altera preferências de assistência. |
| `mode guided`, `direct` | Seleciona colaboração mais guiada ou direta. |
| `handoff` | Registra objetivo, estado, decisões, arquivos, testes, riscos e próximo passo exato. |

```text Codex
$phoxia-devkit feature start documentação versionada
$phoxia-devkit review accessibility
$phoxia-devkit release analyze
```

```text Claude Code
/phoxia-core:devkit feature start documentação versionada
/phoxia-core:devkit review accessibility
/phoxia-core:devkit release analyze
```
