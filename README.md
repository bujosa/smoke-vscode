# Smoke for VS Code & Cursor

Language support for [**Smoke**](https://bujosa.github.io/smoke/), one language for the server, the page and the phone. A language server client, project commands, highlighting, snippets and two color themes, with no npm dependencies.

![A Smoke program in the two color themes, Smoke Dark and Smoke Light](https://raw.githubusercontent.com/bujosa/smoke-vscode/main/images/themes.png)

## Features

- **Language server**: errors as you type, hover types, go to definition, find all references, rename, inlay type hints, completion, formatting and quick fixes. The extension talks to `smoke lsp` directly.
- **Project commands**: run a file, start the dev server, run tests, verify the project, generate a module, create a project, audit packages. A failed test links to its line.
- **Two color themes**, `Smoke Dark` and `Smoke Light`: the code is grey and what is wrong is orange, so a mistake is the only color on the screen.
- **Highlighting and snippets** for the whole language, including `app` and `resource` from Smokestack, the framework that ships with the compiler.
- **Compiler discovery** on `PATH`, `~/.local/bin`, `/opt/homebrew/bin`, `/usr/local/bin` and `~/.cargo/bin`, so it also works when the editor starts from the Dock.

## Install

1. Install the compiler. On Windows, [download it](https://github.com/bujosa/smoke/releases/latest).

   ```sh
   curl -fsSL https://raw.githubusercontent.com/bujosa/smoke/main/install.sh | bash
   ```

2. Install the extension. In VS Code, open **Extensions** and search for `smoke-lang`. In an editor that does not find it, download the `.vsix` file from [Releases](https://github.com/bujosa/smoke-vscode/releases) and choose **Install from VSIX…** in the menu of the Extensions view.

To use a color theme, run **Preferences: Color Theme** and choose `Smoke Dark` or `Smoke Light`.

If the compiler is somewhere else, set **Settings → Smoke › Binary Path** (`smoke.binaryPath`).

## Moving from the Onza extension

Smoke is the new name of Onza. The editor sees this as a different extension, so remove the old one first. With both installed, every message appears twice.

```sh
code --uninstall-extension onza-lang.onza-lang
```

- Files that end in `.oz` or `.onza` still open with this extension.
- A path saved in `onza.binaryPath` is still read.
- Commands are now `smoke.*`. Change your own keyboard shortcuts that call `onza.*`.

## Build it yourself

```sh
node --test tests/extension.test.cjs
bash scripts/pack-vsix.sh
```

The sources come from `editors/vscode` in the [Smoke repository](https://github.com/bujosa/smoke). Change them there first, and then copy them here.

## Links

- Compiler and language: [github.com/bujosa/smoke](https://github.com/bujosa/smoke)
- Documentation: [bujosa.github.io/smoke-docs](https://bujosa.github.io/smoke-docs/)
