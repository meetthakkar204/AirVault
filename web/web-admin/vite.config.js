import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@airvault/shared-ui': path.resolve(__dirname, '../shared-ui/src/index.js'),
    },
  },
  server: {
    port: 5173,
  },
});
