import path from 'path';

import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [], // skip PostCSS entirely in test runs
    },
  },
  test: {
    environment: 'jsdom',
    globalSetup: [],
    setupFiles: ['./src/testing/test-setup.ts'],
    globals: true,
    exclude: ['**/node_modules/**', '**/.next/**', 'e2e/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov', 'html'],
      exclude: [
        '**/node_modules/**',
        '**/.next/**',
        '**/e2e/**',
        '**/*.config.*',
        '**/testing/**',
        '**/__tests__/**',
        '**/*.test.*',
        '**/*.spec.*',
      ],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
