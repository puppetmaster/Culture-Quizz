// Fabrique www/ à partir du jeu web (dossier parent) : mêmes fichiers, polices embarquées, pont natif en plus
import { build } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
rmSync('www', { recursive: true, force: true }); mkdirSync('www');
let h = readFileSync('../index.html', 'utf8');
const swap = (a, b) => { if (!(a instanceof RegExp ? a.test(h) : h.includes(a))) throw Error('introuvable dans index.html : ' + a); h = h.replace(a, b); };
swap('width=device-width,initial-scale=1', 'width=device-width,initial-scale=1,viewport-fit=cover');
swap(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>/, '<link rel="stylesheet" href="fonts.css">');
swap('<script src="questions.js">', '<script src="native.js"></script><script src="questions.js">');
writeFileSync('www/index.html', h);
for (const f of ['questions.js', 'voyage.js']) cpSync('../' + f, 'www/' + f);
cpSync('../langues', 'www/langues', { recursive: true });
let css = '';
for (const [s, range] of [['latin-ext', 'U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20C0'], ['latin', 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212']]) {
  cpSync(`node_modules/@fontsource-variable/archivo/files/archivo-${s}-standard-normal.woff2`, `www/archivo-${s}.woff2`);
  css += `@font-face{font-family:Archivo;font-weight:100 900;font-stretch:62% 125%;font-display:block;src:url(archivo-${s}.woff2) format("woff2");unicode-range:${range}}\n`;
}
writeFileSync('www/fonts.css', css);
cpSync('voix', 'www/voix', { recursive: true, filter: f => !/outils|\.md$/.test(f) });
await build({ entryPoints: ['src/native.js'], bundle: true, format: 'iife', target: 'es2020', minify: true, outfile: 'www/native.js' });
console.log('www/ prêt');
