const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const { resolveBinaryPath, getConfiguredBinary, buildCompilerEnv } = require("../binary");
const { registerCommands } = require("../commands");

test("manifest, grammar, snippets and language configuration are valid JSON", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  const grammar = JSON.parse(
    fs.readFileSync(path.join(root, "syntaxes", "aether.tmLanguage.json"), "utf8")
  );
  const snippets = JSON.parse(fs.readFileSync(path.join(root, "snippets.json"), "utf8"));
  const langCfg = JSON.parse(
    fs.readFileSync(path.join(root, "language-configuration.json"), "utf8")
  );

  assert.equal(pkg.main, "./extension.js");
  for (const extension of [".smoke", ".oz", ".onza"]) {
    assert.ok(pkg.contributes.languages[0].extensions.includes(extension), extension);
  }
  assert.ok(pkg.contributes.commands.length >= 10);
  assert.equal(grammar.scopeName, "source.aether");
  assert.ok(Object.keys(snippets).length >= 10);
  assert.equal(langCfg.comments.lineComment, "//");
  assert.deepEqual(
    pkg.contributes.themes.map((theme) => {
      const colors = JSON.parse(fs.readFileSync(path.join(root, theme.path), "utf8"));
      return [theme.label, theme.uiTheme, colors.type];
    }),
    [
      ["Smoke Dark", "vs-dark", "dark"],
      ["Smoke Light", "vs", "light"],
    ]
  );
});

test("a compiler path saved under the earlier name is still used", () => {
  const vscode = {
    workspace: {
      getConfiguration: (section) => ({
        inspect: () => (section === "onza" ? { globalValue: "/opt/onza/bin/onza" } : undefined),
        get: (_, fallback) => fallback,
      }),
    },
  };
  assert.equal(getConfiguredBinary(vscode), "/opt/onza/bin/onza");
});

test("resolveBinaryPath discovers ~/.local/bin/smoke even on minimal macOS GUI PATH", () => {
  const mockVscode = {
    workspace: {
      getConfiguration: (section) => ({
        inspect: () => undefined,
        get: (_, fallback) => (section === "smoke" ? "smoke" : fallback),
      }),
    },
  };

  assert.equal(
    resolveBinaryPath(mockVscode, "/tmp/demo", {
      platform: "darwin",
      homeDir: "/Users/dev",
      env: { PATH: "/usr/bin:/bin" },
      existsSync: (p) => p === "/Users/dev/.local/bin/smoke",
    }),
    "/Users/dev/.local/bin/smoke"
  );

  assert.equal(
    resolveBinaryPath(mockVscode, "/tmp/demo", {
      platform: "darwin",
      homeDir: "/Users/dev",
      env: { PATH: "/opt/custom/bin:/usr/bin" },
      existsSync: (p) => p === "/opt/custom/bin/smoke",
    }),
    "/opt/custom/bin/smoke"
  );

  const env = buildCompilerEnv(
    { PATH: "/usr/bin:/bin" },
    {
      platform: "darwin",
      homeDir: "/Users/dev",
      dirExists: (p) => p === "/Users/dev/.bun/bin" || p === "/opt/homebrew/bin",
    }
  );
  assert.ok(env.PATH.includes("/Users/dev/.bun/bin"));
  assert.ok(env.PATH.includes("/opt/homebrew/bin"));
});

test("registerCommands wires every command declared in package.json", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  const registered = new Set();
  const vscode = {
    workspace: { isTrusted: true, textDocuments: [], workspaceFolders: [] },
    commands: {
      registerCommand: (id) => {
        registered.add(id);
        return { dispose() {} };
      },
    },
    window: {
      createOutputChannel: () => ({ appendLine() {}, clear() {}, show() {}, dispose() {} }),
    },
  };

  registerCommands(vscode, { subscriptions: [] }, () => "smoke");

  for (const cmd of pkg.contributes.commands) {
    assert.ok(registered.has(cmd.command), `Missing command registration for ${cmd.command}`);
  }
});

test("pack-vsix.sh builds a valid installable VSIX archive", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "smoke-vsix-test-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const out = path.join(dir, "test.vsix");
  execFileSync("bash", [path.join(root, "scripts", "pack-vsix.sh"), out], { cwd: root });
  assert.ok(fs.existsSync(out));
  const listing = execFileSync("unzip", ["-Z1", out], { encoding: "utf8" });
  for (const required of [
    "[Content_Types].xml",
    "extension.vsixmanifest",
    "extension/package.json",
    "extension/README.md",
    "extension/CHANGELOG.md",
    "extension/LICENSE.txt",
    "extension/extension.js",
    "extension/commands.js",
    "extension/binary.js",
    "extension/snippets.json",
    "extension/smoke.png",
    "extension/syntaxes/aether.tmLanguage.json",
    "extension/themes/smoke-dark.json",
    "extension/themes/smoke-light.json",
  ]) {
    assert.ok(listing.includes(required), `VSIX missing ${required}`);
  }

  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  const manifest = execFileSync("unzip", ["-p", out, "extension.vsixmanifest"], { encoding: "utf8" });
  assert.ok(manifest.includes(`Id="${pkg.name}" Version="${pkg.version}" Publisher="${pkg.publisher}"`));
  assert.ok(manifest.includes(`Id="Microsoft.VisualStudio.Code.Engine" Value="${pkg.engines.vscode}"`));
  for (const [, file] of manifest.matchAll(/<Asset [^>]*Path="([^"]+)"/g)) {
    assert.ok(listing.split("\n").includes(file), `the manifest names ${file}, which is not in the package`);
  }
});
