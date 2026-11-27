import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build works from any host path (domain root, sub-folder or local file preview).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2019',
    cssCodeSplit: false,
    // The single-file preview embeds every font; the real build keeps them as separate files.
    assetsInlineLimit: process.env.VITE_PREVIEW === '1' ? 100_000_000 : 0,
    copyPublicDir: process.env.VITE_PREVIEW !== '1',
  },
});
