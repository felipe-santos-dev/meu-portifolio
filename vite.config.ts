import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // O site vive em /meu-portifolio/ no GitHub Pages, não na raiz do domínio.
  base: '/meu-portifolio/',
  build: {
    target: 'es2020',
  },
});
