# Política de releases e versionamento

Cada produto e repositório tem uma versão independente.

## Versionamento semântico

- Patch: correção compatível com versões anteriores.
- Minor: capacidade compatível com versões anteriores.
- Major: alteração incompatível do contrato público.
- `0.y.z`: desenvolvimento inicial.
- `1.0.0`: primeiro contrato público estável.

## Canais

```text
experimental -> alpha -> beta -> rc -> stable
```

## Exemplos

- `0.0.1`: protótipo descartável.
- `0.1.0`: primeira prévia utilizável.
- `0.4.2`: correção de prévia.
- `1.0.0-alpha.1`: candidato estável inicial.
- `1.0.0-beta.1`: testes mais amplos.
- `1.0.0-rc.1`: release estável pretendida, salvo bloqueio.
- `1.0.0`: compromisso de compatibilidade.

Para produtos anteriores à 1.0, correções usam patch e funcionalidades ou alterações incompatíveis usam minor com notas explícitas.

Para 1.0 e posteriores, `fix` sugere patch, `feat` sugere minor e contratos públicos incompatíveis sugerem major.

Mensagens de commit são evidências, não autoridade final. Um mantenedor aprova o plano de release.
