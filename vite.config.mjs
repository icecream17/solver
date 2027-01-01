import { defineConfig } from 'vite'

export default defineConfig({
   base: '/solver/',
   // Keep the experimental build separate from CRA's build/ directory.
   build: { outDir: 'dist' },
})
