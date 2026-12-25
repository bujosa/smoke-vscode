# Changelog

## [1.10.1] - 2026-12-25
- The package describes the extension completely, so editors show its changelog, license, links and the version of VS Code it needs.

## [1.10.0] - 2026-12-25
- Onza is now **Smoke**. The extension id is `smoke-lang.smoke-lang`: remove `onza-lang.onza-lang` before you install this one.
- Commands and settings are now `smoke.*`. The compiler path in `onza.binaryPath` is still read, and `.oz` and `.onza` files still open.
- Added two color themes, **Smoke Dark** and **Smoke Light**.
- Added highlighting for `app` and `resource`, and a snippet for a Smokestack application.
- **Smoke: Run Tests** shows the error of each failed test and links to its line. **Smoke: Verify Project** shows compiler errors as readable lines.
- Names such as `item.view` or `title:` are no longer colored as keywords.
- New icon.

## [1.8.0] - 2026-12-16
- Added syntax highlighting and snippets for `trait`, `impl Trait for Type`, `impl`, `@worker`, `@cron`, `on_channel`, and `ai.extract`.
- Added **Onza: Open Interactive REPL** (`onza.openRepl`) and **Onza: Audit Package Dependencies** (`onza.pkgAudit`) commands.
- Added Marketplace gallery metadata and automated GitHub Release + VS Code Marketplace / Open VSX publish workflow.

## [1.7.0] - 2026-12-15
- Wired Find All References, Safe Workspace Rename, Inlay Type Hints, and `impl` receiver dot-completion via the zero-dependency Onza LSP.

## [1.6.0] - 2026-12-14
- Unified `onza` binary discovery, Quick Actions menu, diagnostics, hover, go-to-definition, formatting, and quick fixes.
