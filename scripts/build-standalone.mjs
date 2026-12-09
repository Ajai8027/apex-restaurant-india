import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Builds one self-contained HTML file: the compiled CSS and JavaScript are
// inlined and every SVG image becomes a data URI. Unlike the root index.html
// (which intentionally keeps assets/ next to it), this file can be downloaded
// on its own and opened from any folder on a desktop or mobile device.
//
// Usage:
//   npm run build:standalone
//   node scripts/build-standalone.mjs --out path/to/index.html

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assetsDir = path.join(root, 'assets');

const args = process.argv.slice(2);
const outIndex = args.indexOf('--out');
const outPath =
  outIndex !== -1 && args[outIndex + 1]
    ? path.resolve(args[outIndex + 1])
    : path.join(root, 'standalone', 'index.html');

const read = (file) => readFile(file, 'utf8');

const html = await read(path.join(root, 'index.html'));
const css = await read(path.join(assetsDir, 'css', 'styles.css'));
const js = await read(path.join(assetsDir, 'js', 'app.js'));

const imageDir = path.join(assetsDir, 'images');
const imageFiles = (await readdir(imageDir)).filter((file) => /\.svg$/i.test(file));
if (imageFiles.length === 0) {
  throw new Error('No SVG images found in assets/images.');
}

const dataUris = new Map();
for (const file of imageFiles) {
  const bytes = await readFile(path.join(imageDir, file));
  dataUris.set(file, `data:image/svg+xml;base64,${bytes.toString('base64')}`);
}

const replaceImages = (text) => {
  let next = text;
  for (const [file, dataUri] of dataUris) {
    next = next.split(`assets/images/${file}`).join(dataUri);
  }
  return next;
};

const inlinedCss = replaceImages(css);
const inlinedJs = replaceImages(js);
const logoUri = dataUris.get('logo.svg');

if (!logoUri) {
  throw new Error('assets/images/logo.svg is required for the favicon.');
}

let output = html;

if (!/<link\b[^>]*\brel="stylesheet"[^>]*>/i.test(output)) {
  throw new Error('index.html has no stylesheet link to inline.');
}
if (!/<script\b[^>]*\bsrc="assets\/js\/app\.js"[^>]*><\/script>/i.test(output)) {
  throw new Error('index.html has no compiled script tag to inline.');
}

// Use replacer functions, not replacement strings: the minified bundle
// contains "$&"-style sequences that String.replace would otherwise expand.
const styleTag = `<style>\n${inlinedCss.replace(/<\/style/gi, '<\\/style')}\n</style>`;
const scriptTag = `<script>\n${inlinedJs.replace(/<\/script/gi, '<\\/script')}\n</script>`;
const iconTag = `<link rel="icon" type="image/svg+xml" href="${logoUri}" />`;

output = output.replace(/<link\b[^>]*\brel="stylesheet"[^>]*>/i, () => styleTag);
output = output.replace(/<link\b[^>]*\brel="icon"[^>]*>/i, () => iconTag);

// An inline script ignores "defer", so it must sit after #root at the end of
// the body rather than in the head where the compiled script tag lived.
output = output.replace(
  /<script\b[^>]*\bsrc="assets\/js\/app\.js"[^>]*><\/script>\s*/i,
  () => '',
);
if (!/<\/body>/i.test(output)) {
  throw new Error('index.html has no closing body tag.');
}
output = output.replace(/<\/body>/i, () => `${scriptTag}\n  </body>`);

const leftovers = output.match(/assets\/images\/[a-z0-9-]+\.svg/gi) ?? [];
if (leftovers.length > 0) {
  throw new Error(`Standalone build still references local images: ${[...new Set(leftovers)].join(', ')}`);
}
if (/<(?:script|link)\b[^>]*(?:src|href)="assets\//i.test(output)) {
  throw new Error('Standalone build still references local assets.');
}
if (/type="module"/i.test(output)) {
  throw new Error('Standalone build must not load a module script.');
}

await mkdir(path.dirname(outPath), { recursive: true });
await writeFile(outPath, output, 'utf8');

const kb = Math.round(output.length / 1024);
console.log(`Standalone page written to ${path.relative(root, outPath)} (${kb} KB, ${imageFiles.length} images inlined)`);
