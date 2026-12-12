// Writes dist/tokens.css and dist/tailwind.css from the compiled tokens (runs after tsc).
import { writeFileSync } from 'node:fs';
import { toCssVariables, toTailwindCss } from '../dist/index.js';

writeFileSync(new URL('../dist/tokens.css', import.meta.url), toCssVariables());
writeFileSync(new URL('../dist/tailwind.css', import.meta.url), toTailwindCss());
console.log('Wrote dist/tokens.css and dist/tailwind.css');
