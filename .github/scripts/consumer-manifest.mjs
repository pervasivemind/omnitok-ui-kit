// Writes the package.json that is published on the package branch: the one of
// packages/core without `scripts` and without `devDependencies`.
//
// npm prepares a git dependency when its manifest has a `build`, `prepare`,
// `prepack`, `preinstall`, `install` or `postinstall` script: it runs a full
// install of that package, devDependencies included, inside the install of
// whoever depends on it. The published tree is already built, so the manifest
// must give npm nothing to prepare.
//
// Usage: node consumer-manifest.mjs <source package.json> <target package.json>
import { readFileSync, writeFileSync } from 'node:fs';

const [source, target] = process.argv.slice(2);
if (!source || !target) {
  console.error('usage: consumer-manifest.mjs <source package.json> <target package.json>');
  process.exit(2);
}

const manifest = JSON.parse(readFileSync(source, 'utf8'));
const { scripts: _scripts, devDependencies: _devDependencies, ...published } = manifest;

for (const field of ['name', 'version', 'main', 'module', 'types', 'exports', 'dependencies', 'peerDependencies']) {
  if (published[field] === undefined) {
    console.error(`::error::${source} has no "${field}": the published package would not install or resolve`);
    process.exit(1);
  }
}
if (published.workspaces !== undefined) {
  console.error(`::error::${source} declares "workspaces": npm would prepare the git dependency again`);
  process.exit(1);
}

writeFileSync(target, `${JSON.stringify(published, null, 2)}\n`);
console.log(`published manifest: ${published.name}@${published.version}, ${Object.keys(published).length} fields, no scripts, no devDependencies`);
