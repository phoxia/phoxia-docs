# Integridade do pacote

Releases do Phoxia DevKit usam o manifesto do pacote e os registros de release do repositório como evidências.

## Versão e publicação

Os scripts do pacote executam a geração do manifesto durante `npm version`. Os mantenedores revisam `MANIFEST.json` e `SHA256SUMS.txt`, aprovam a versão semântica e então publicam com `npm publish` ou o script de release correspondente.

```bash terminal · release
npm run manifest
npm version patch
npm publish
```

## Limite de integridade

`MANIFEST.json` registra caminhos empacotados e valores SHA-256. `SHA256SUMS.txt` fornece a lista de checksums revisável. Regenere ambos a partir da árvore de release, não edite hashes manualmente e não publique quando os artefatos gerados divergirem do conteúdo aprovado do pacote.

O mantenedor continua sendo a autoridade final para escolher a versão e publicar. A automação prepara evidências; ela não aprova uma release.
