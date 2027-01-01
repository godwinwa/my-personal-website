import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Dutch is the main page (/), English lives at /en/
      input: {
        nl: 'index.html',
        en: 'en/index.html',
      },
    },
  },
});
