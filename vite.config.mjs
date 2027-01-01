import { defineConfig } from 'vite'

export default defineConfig({
   base: '/solver/',
   // Keep production output separate from CRA's temporary build/ fallback.
   build: { outDir: 'dist' },
})
