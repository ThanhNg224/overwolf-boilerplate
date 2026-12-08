import dotenv from 'dotenv';
dotenv.config();

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

const { PORT = 3001 } = process.env;

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
    proxy: {
      '/api': {
        target: `http://localhost:${PORT}`,
        changeOrigin: true,
      },
    },
  },
  root: resolve(__dirname, 'src/app'),
  base: './',
  build: {
    target: 'esnext',
    emptyOutDir: true,
    outDir: resolve(__dirname, 'dist/overwolf/build'),
    rollupOptions: {
      input: {
        background: resolve(__dirname, 'src/app/background.html'),
        development: resolve(__dirname, 'src/app/development.html'),
        index: resolve(__dirname, 'src/app/index.html'),
      },
    },
  },
});
