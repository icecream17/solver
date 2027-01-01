import { defineConfig } from 'vite'

export default defineConfig({
   base: '/solver/',
   // Keep production output separate from CRA's temporary build/ fallback.
   build: { outDir: 'dist' },
   test: {
      globals: true,
      environment: 'jsdom',
      include: ['src/**/*.test.{ts,tsx}'],
      setupFiles: ['src/setupTests.ts', 'scripts/vitest-setup.mjs'],
   },
})
