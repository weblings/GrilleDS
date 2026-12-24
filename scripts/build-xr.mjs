// Writes dist/xr from the built package, so XR tokens and filled icons can't drift from the web ones.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { writeXrExport } from './xr-export.mjs';

const icons = await import(pathToFileURL(resolve('dist/index.js')).href);
const tokens = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'));
const { tokenCount, iconCount } = writeXrExport({ tokens, icons, outDir: 'dist/xr' });
console.log(`xr: wrote ${tokenCount} tokens and ${iconCount} filled icons to dist/xr`);
