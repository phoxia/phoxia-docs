# Package integrity

Phoxia DevKit releases use the package manifest and repository release records as evidence.

## Version and publish

The package scripts run manifest generation during `npm version`. Maintainers review the resulting `MANIFEST.json` and `SHA256SUMS.txt`, approve the semantic version and then publish with `npm publish` or the matching release script.

```bash terminal · release
npm run manifest
npm version patch
npm publish
```

## Integrity boundary

`MANIFEST.json` records packaged paths and SHA-256 values. `SHA256SUMS.txt` provides the reviewable checksum list. Regenerate both from the release tree, do not edit their hashes by hand, and do not publish when generated artifacts differ from the approved package contents.

The maintainer remains the final authority for version selection and publication. Automation prepares evidence; it does not approve a release.
