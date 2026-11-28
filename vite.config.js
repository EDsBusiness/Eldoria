import { defineConfig } from 'vite';

export default defineConfig({
  base: '/website/',
  build: {
    outDir: 'dist',
    assetsDir: 'static',
    sourcemap: false,
    minify: 'esbuild',
    cssCodeSplit: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        entryFileNames: 'static/js/[hash].js',
        chunkFileNames: 'static/js/[hash].js',
        assetFileNames: 'static/[ext]/[hash][extname]'
      }
    }
  }
});
