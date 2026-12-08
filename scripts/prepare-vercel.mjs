import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const builtHtmlPath = path.join(distDir, 'src', 'app.html');
const outputHtmlPath = path.join(distDir, 'index.html');

let html;
try {
  html = await readFile(builtHtmlPath, 'utf8');
} catch {
  throw new Error('dist/src/app.html is missing. Run "vite build" first.');
}

// Vite emits a hashed copy of the favicon because it appears in the HTML.
// Use the shared image instead so the deployment keeps a single logo file.
html = html.replace(
  /<link\b[^>]*\brel="icon"[^>]*>/i,
  '<link rel="icon" type="image/svg+xml" href="/assets/images/logo.svg" />',
);
await writeFile(outputHtmlPath, html, 'utf8');
await rm(path.join(distDir, 'src'), { recursive: true, force: true });

await mkdir(path.join(distDir, 'assets'), { recursive: true });
await cp(path.join(root, 'assets', 'images'), path.join(distDir, 'assets', 'images'), {
  recursive: true,
  force: true,
});
await cp(path.join(root, 'robots.txt'), path.join(distDir, 'robots.txt'), { force: true });

for (const file of await readdir(path.join(distDir, 'assets'))) {
  if (/^logo-.*\.svg$/i.test(file)) {
    await rm(path.join(distDir, 'assets', file), { force: true });
  }
}

console.log('Vercel deployment output prepared in dist/ (dist/index.html).');
