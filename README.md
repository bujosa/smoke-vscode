# Onza for VS Code & Cursor

Official language support, zero-dependency LSP, and full-stack project commands for **Onza (`.oz` / `.onza`)**.

## Features

- **Real-time LSP IntelliSense**: Diagnostics, Hover, Go-to-Definition, **Find All References**, **Safe Workspace Rename**, **Inlay Type Hints**, receiver dot-completion for `impl` & `trait` methods, Document Formatting, and Quick Fixes.
- **Zero-dependency Language Server**: Talks directly to `onza lsp` over stdio — no Node language-client bloat.
- **One-Click Project Commands**:
  - `Onza: New Project` / `Onza: Generate Module`
  - `Onza: Run Current File` / `Onza: Start Dev Server`
  - `Onza: Open Interactive REPL` (`onza repl`)
  - `Onza: Run Tests` / `Onza: Verify Project`
  - `Onza: Audit Package Dependencies` (`onza pkg audit`)
  - `Onza: Auto-Fix Current File` / `Onza: Check Runtimes (Doctor)`
- **Rich Syntax Highlighting & Snippets**: Full highlighting and tab-stop snippets for `model`, `enum`, `trait`, `impl`, `service`, `view`, `route`, `@worker`, `@cron`, `on_channel`, `ai.extract`, `Canvas`, `Shader`, `Landscape`, and `test`.

## Install

1. Install the Onza compiler:
   ```sh
   curl -fsSL https://raw.githubusercontent.com/bujosa/onza/main/install.sh | sh
   ```
2. Install this extension from the VS Code Marketplace / Open VSX, or download the `.vsix` from [Releases](https://github.com/bujosa/onza-vscode/releases) and run:
   ```sh
   code --install-extension onza-lang-1.8.0.vsix
   ```

## Links

- Compiler & Language: [github.com/bujosa/onza](https://github.com/bujosa/onza)
- Documentation & Playground: [github.com/bujosa/onza-docs](https://github.com/bujosa/onza-docs)
