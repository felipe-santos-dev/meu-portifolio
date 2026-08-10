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
  // Publicando em GitHub Pages dentro de um subdiretório, troque para '/nome-do-repositorio/'.
  base: '/',
  build: {
    target: 'es2020',
  },
});
