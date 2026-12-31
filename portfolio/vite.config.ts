import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  // dev: '/' (localhost) | build: './' (relatywne) — działa i na GitHub Pages
  // (…/REACT_SPA_CV/), i w Dockerze/nginx (root /). Bez śledzenia env / targetów.
  base: mode === 'production' ? './' : '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Vite 8 (rolldown) expects the function form, not the object form.
        manualChunks(id: string) {
          if (!id.includes('node_modules')) return;
          if (id.includes('framer-motion')) return 'motion';
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react';
        },
      },
    },
  },
}));
