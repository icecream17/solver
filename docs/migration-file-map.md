# React to Svelte migration file map

Track moved or replaced files as each PR lands; unchanged files need no separate entry.

| Existing path | New path | Status |
| --- | --- | --- |
| `public/index.html` | [`index.html`](../index.html) | Vite entry, adapted from CRA; both are used during the transition |
| CRA build configuration (react-scripts) | [`vite.config.mjs`](../vite.config.mjs) | Parallel Vite build |
| `build/` | `dist/` | Vite output; Pages still deploys `build/` |

[#640](https://github.com/icecream17/solver/pull/640) keeps `src/index.tsx`, the React components, solver, existing tests and public assets unchanged. As components move, add their old and new paths here and note any temporary adapters; see [#618](https://github.com/icecream17/solver/issues/618).
