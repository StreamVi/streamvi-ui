#!/usr/bin/env node
import { readFile, realpath, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Opt-in repair for MUI 9.5/9.6's optional easing declaration; never changes runtime code. */
export async function patchMuiEasing({ projectRoot = process.cwd() } = {}) {
  const require = createRequire(join(resolve(projectRoot), 'package.json'));
  const manifestPath = require.resolve('@mui/material/package.json');
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  const original = /export interface EasingProps \{\n  easing: string \| \{([\s\S]*?)\n  \};\n\}/;
  const fixed = /export interface EasingProps \{\n  easing: string \| \{([\s\S]*?)\n  \} \| undefined;\n\}/;
  const edits = [];
  for (const ext of ['ts', 'mts']) {
    const path = join(dirname(manifestPath), `transitions/types.d.${ext}`);
    const source = await readFile(path, 'utf8');
    if (fixed.test(source)) continue;
    if (!/^9\.(5|6)\./.test(manifest.version) || !original.test(source)) {
      throw new Error(`Unsupported MUI ${manifest.version} declaration in ${path}; no files changed.`);
    }
    edits.push({
      path,
      source: source.replace(original, 'export interface EasingProps {\n  easing: string | {$1\n  } | undefined;\n}'),
    });
  }
  for (const edit of edits) await writeFile(edit.path, edit.source);
  return { version: manifest.version, changed: edits.map((edit) => edit.path) };
}

if (
  process.argv[1] &&
  (await realpath(resolve(process.argv[1]))) === (await realpath(fileURLToPath(import.meta.url)))
) {
  console.log(JSON.stringify(await patchMuiEasing(), null, 2));
}
