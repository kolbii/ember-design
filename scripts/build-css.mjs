import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(root, 'dist');
mkdirSync(distDir, { recursive: true });

const layers = ['tokens', 'base', 'layout', 'components', 'charts'];

const header = `/* ==========================================================================
   @kolbii/ember-design v2.0.0 — Bundled Stylesheet
   Mobile-first, architectural design system (12 themes: dark/light x 6 accents).
   Import once at your app root: import '@kolbii/ember-design/styles.css';
   ========================================================================== */

@layer tokens, base, layout, components, charts, utilities;
`;

const combined = layers
  .map((name) => {
    const content = readFileSync(resolve(root, 'css/layers', `${name}.css`), 'utf8').trim();
    return `\n@layer ${name} {\n${content}\n}\n`;
  })
  .join('\n');

writeFileSync(resolve(distDir, 'styles.css'), `${header}${combined}`, 'utf8');

const tokensOnly = readFileSync(resolve(root, 'css/layers/tokens.css'), 'utf8');
writeFileSync(resolve(distDir, 'tokens.css'), tokensOnly, 'utf8');

console.log('Built dist/styles.css and dist/tokens.css');
