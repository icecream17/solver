# React to Svelte migration file map

Track moved or replaced files as each PR lands; unchanged files need no separate entry.

| Existing path | New path | Status |
| --- | --- | --- |
| `public/index.html` | [`index.html`](../index.html) | Vite entry for development and production; CRA entry removed |
| CRA build configuration (react-scripts) | [`vite.config.mjs`](../vite.config.mjs) | Vite development and production build |
| `build/` | `dist/` | Pages deploys `dist/`; CRA fallback removed |
| `src/react-app-env.d.ts` | [`src/vite-env.d.ts`](../src/vite-env.d.ts) | Vite and Vitest types |
| Jest / CRA test runner | Vitest | Same tests, LCOV coverage; temporary bridge removed |

[#640](https://github.com/icecream17/solver/pull/640) keeps `src/index.tsx`, the React components, solver, existing tests and public assets unchanged. As components move, add their old and new paths here and note any temporary adapters; see [#618](https://github.com/icecream17/solver/issues/618).
