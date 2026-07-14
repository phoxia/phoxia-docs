# Docs Task 3 hardening design

## Scope

Harden the existing build-time Markdown renderer and responsive article experience without new dependencies or AST infrastructure.

## Rendering

- Render simple GFM tables used by the real Kit sources with semantic `table`, `thead`, `tbody`, `th` and `td` markup.
- Keep only HTTP(S) Markdown links active; escape unsafe schemes as visible text.
- Treat an unclosed fenced block as code through end of input.
- Generate non-empty unique heading IDs: `section`, `section-2`, and suffixes for duplicate named headings.

## Routes and interface

- Serve `/pt-BR/kit` as a valid localized Kit index whose article links remain under `/pt-BR/kit`.
- Keep the inline table of contents on desktop and expose the same links in a native collapsible `details` control on tablet and mobile.
- On copy success, announce success. On clipboard failure, select the code, announce the failure in an `aria-live` status, and tell the reader to use the native copy shortcut.

## Verification

Use test-first unit coverage for renderer edge cases and Playwright coverage for the localized index, responsive TOC and clipboard failure. Preserve Task 2 locale, theme hydration and deployable asset behavior.
