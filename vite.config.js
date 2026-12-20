import { defineConfig } from 'vite';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const pages = readdirSync('src').filter((name) => name.endsWith('.html'));
export default defineConfig({
  root: 'src',
  envDir: '..',
  base: './',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: { input: pages.map((name) => resolve('src', name)) },
  },
});
