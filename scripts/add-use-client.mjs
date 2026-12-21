import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const distDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const files = ['index.js', 'index.cjs', 'charts.js', 'charts.cjs'];

for (const file of files) {
  const fullPath = resolve(distDir, file);
  if (!existsSync(fullPath)) continue;
  const content = readFileSync(fullPath, 'utf8');
  if (!content.startsWith("'use client';") && !content.startsWith('"use client";')) {
    writeFileSync(fullPath, `'use client';\n${content}`, 'utf8');
  }
}

console.log('Ensured "use client" directive on dist bundles.');
