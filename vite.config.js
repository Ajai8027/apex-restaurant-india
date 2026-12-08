import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  // The supplied images live in /assets/images and are served directly by Vite
  // in development. The static build copies the compiled CSS and JavaScript
  // next to them.
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(rootDir, 'src/app.html'),
    },
  },
  server: {
    open: process.env.CI ? false : '/src/app.html',
  },
});
