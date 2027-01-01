import { defineConfig } from 'vite'

export default defineConfig({
   base: '/solver/',
   plugins: [{
      name: 'dev-style-csp',
      apply: 'serve',
      transformIndexHtml(html, context) {
         // The development server injects CSS; preview serves the strict production CSP.
         return context.server ? html.replace("default-src 'self';", "default-src 'self'; style-src 'self' 'unsafe-inline';") : html
      },
   }],
   server: { watch: { ignored: ['**/coverage/**'] } },
   build: { outDir: 'dist' },
   test: {
      globals: true,
      environment: 'jsdom',
      include: ['src/**/*.test.{ts,tsx}'],
      setupFiles: ['src/setupTests.ts'],
      coverage: {
         include: ['src/**/*.{js,jsx,ts,tsx}'],
         exclude: ['src/**/*.d.ts', 'src/**/*.test.{js,jsx,ts,tsx}'],
         reporter: ['text', 'lcov'],
      },
   },
})
