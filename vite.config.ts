import path from 'node:path';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
  esbuild: { keepNames: true },
  server: {
    proxy: { '/api': 'http://127.0.0.1:8787' },
  },
  resolve: {
    alias: {
      '~': path.resolve(__dirname, 'src'),
      catalog: path.resolve(__dirname, 'src/catalog'),
      core: path.resolve(__dirname, 'src/core'),
    },
  },
});
