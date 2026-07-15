# FEAT-0002: Versioned localized product documentation

Status: implemented

## Objective

Publish navigable, immutable product documentation for Phoxia Kit and Phoxia Auditlog with version and locale encoded in canonical URLs.

## Public contract

- English canonical routes use `/{product}/{version}/{article}`.
- Brazilian Portuguese routes use `/pt-BR/{product}/{version}/{article}`.
- `/{product}` and `/{product}/latest` redirect to the current manifest's latest version.
- Locale switching preserves the selected product, version and article.
- Kit exposes 1.0.0, 1.0.1 and 1.0.2. Auditlog exposes 0.1.0.
- Version lists are newest-first and label only the current newest release as `latest`.
- Changelog documentation links preserve release version and add the active Portuguese prefix.

## Content

Every released document has explicit English and Brazilian Portuguese source. Kit 1.0.2 adds operational references for every executable command and option, the `phxdk` alias, AI navigator commands, bundled skills, profile boundaries, lifecycle flows, Visual Fidelity and plugin/integration policy. The plugin reference distinguishes bundled Phoxia components from external Ponytail, Superpowers and repository-local Playwright.

## Safety and accessibility

Markdown rendering escapes source and supports a constrained set of headings, lists, tables, labeled fences, approved callouts and HTTPS links. Clipboard failure selects source and announces a manual action. Mobile navigation uses a modal drawer with Escape close and focus restoration. The localized 404 provides a clear home CTA.

## Evidence

The source catalog and tests validate immutable manifests, existing bilingual files and canonical URL parsing. Playwright covers redirects, locale preservation, version selection, release ordering, code geometry, clipboard fallback, mobile navigation and 404 behavior. Approved HTML hashes and implementation screenshots are recorded in `design/VISUAL-CONTRACT.md`.
