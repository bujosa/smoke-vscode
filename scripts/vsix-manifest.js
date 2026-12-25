// Print the manifest that VS Code and the marketplaces read, from package.json.
const pkg = require("../package.json");

const escape = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const { languages, themes, snippets } = pkg.contributes;
const tags = [
  ...pkg.keywords,
  ...(themes ? ["theme", "color-theme"] : []),
  ...(snippets ? ["snippet"] : []),
  ...languages.flatMap((language) => [
    language.id,
    ...language.extensions.map((extension) => "__ext_" + extension.slice(1)),
  ]),
];
const properties = {
  "Microsoft.VisualStudio.Code.Engine": pkg.engines.vscode,
  "Microsoft.VisualStudio.Code.ExtensionDependencies": "",
  "Microsoft.VisualStudio.Code.ExtensionPack": "",
  "Microsoft.VisualStudio.Code.ExtensionKind": "workspace",
  "Microsoft.VisualStudio.Code.LocalizedLanguages": "",
  "Microsoft.VisualStudio.Code.EnabledApiProposals": "",
  "Microsoft.VisualStudio.Code.ExecutesCode": "true",
  "Microsoft.VisualStudio.Services.Links.Source": pkg.repository.url,
  "Microsoft.VisualStudio.Services.Links.Getstarted": pkg.repository.url,
  "Microsoft.VisualStudio.Services.Links.GitHub": pkg.repository.url,
  "Microsoft.VisualStudio.Services.Links.Support": pkg.bugs.url,
  "Microsoft.VisualStudio.Services.Links.Learn": pkg.homepage,
  "Microsoft.VisualStudio.Services.Branding.Color": pkg.galleryBanner.color,
  "Microsoft.VisualStudio.Services.Branding.Theme": pkg.galleryBanner.theme,
  "Microsoft.VisualStudio.Services.GitHubFlavoredMarkdown": "true",
  "Microsoft.VisualStudio.Services.Content.Pricing": "Free",
  "Microsoft.VisualStudio.Services.EnableMarketplaceQnA": "true",
};
const assets = {
  "Microsoft.VisualStudio.Code.Manifest": "package.json",
  "Microsoft.VisualStudio.Services.Content.Details": "README.md",
  "Microsoft.VisualStudio.Services.Content.Changelog": "CHANGELOG.md",
  "Microsoft.VisualStudio.Services.Content.License": "LICENSE.txt",
  "Microsoft.VisualStudio.Services.Icons.Default": pkg.icon,
};

console.log(`<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011">
  <Metadata>
    <Identity Language="en-US" Id="${escape(pkg.name)}" Version="${escape(pkg.version)}" Publisher="${escape(pkg.publisher)}" />
    <DisplayName>${escape(pkg.displayName)}</DisplayName>
    <Description xml:space="preserve">${escape(pkg.description)}</Description>
    <Tags>${escape([...new Set(tags)].join(","))}</Tags>
    <Categories>${escape(pkg.categories.join(","))}</Categories>
    <GalleryFlags>Public</GalleryFlags>
    <Properties>
${Object.entries(properties)
  .map(([id, value]) => `      <Property Id="${id}" Value="${escape(value)}" />`)
  .join("\n")}
    </Properties>
    <License>extension/LICENSE.txt</License>
    <Icon>extension/${escape(pkg.icon)}</Icon>
  </Metadata>
  <Installation>
    <InstallationTarget Id="Microsoft.VisualStudio.Code" />
  </Installation>
  <Dependencies />
  <Assets>
${Object.entries(assets)
  .map(([type, file]) => `    <Asset Type="${type}" Path="extension/${escape(file)}" Addressable="true" />`)
  .join("\n")}
  </Assets>
</PackageManifest>`);
