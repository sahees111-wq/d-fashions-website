import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/d-fashions-website/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        entryFileNames: 'assets/app-company-headercenterfix.js',
        chunkFileNames: 'assets/[name].js',
          assetFileNames: (assetInfo) => assetInfo.name === 'index.css' ? 'assets/index-company-headercenterfix.css' : 'assets/[name][extname]',
      },
    },
  },
});
