import { defineConfig } from 'vitest/config';

export default defineConfig({
  cacheDir: '../node_modules/.vitest',
  test: {
    watch: false,
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
  },
});
