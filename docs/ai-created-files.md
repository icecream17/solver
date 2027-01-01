# AI-created and AI-assisted files

This inventory distinguishes whole files originally written by AI from pre-existing files AI helped edit. It covers tracked files on `main` at [b776e34](https://github.com/icecream17/solver/commit/b776e34fd413a1dab2f5284b7331be2e92f26b64), after #638 (2026-12-31), with subsequent entries noted below. AI-created does not mean nobody directed, reviewed or later edited the file.

## AI-created files

| File | Origin | Purpose and maintenance |
| --- | --- | --- |
| [`docs/existing-behavior.md`](existing-behavior.md) | [#619](https://github.com/icecream17/solver/pull/619), expanded in [#620](https://github.com/icecream17/solver/pull/620); AI origin confirmed by owner. Includes [later human-proposed wording](https://github.com/icecream17/solver/pull/619#discussion_r4529029766). | Navigation map linking the shipped implementation to tests and prior documentation. Keep links and descriptions aligned with the app; do not treat observations as the desired behavior specification. |
| [`src/keyboardListener.test.ts`](../src/keyboardListener.test.ts) | [#607](https://github.com/icecream17/solver/pull/607), creation [5973f65](https://github.com/icecream17/solver/commit/5973f65198f208750bb5a80c9c08b6c895ace84e); AI origin confirmed by owner. | Tests cancellation on window blur/context menus and keeping modifiers when focus moves. Keep synchronized with intended keyboard behavior; run `yarn test keyboardListener.test.ts`. |
| [`scripts/browser-smoke.mjs`](../scripts/browser-smoke.mjs) | [#638](https://github.com/icecream17/solver/pull/638), explicitly AI-generated. | Optional Playwright check of the production build under `/solver/`. Covers keyboard/editing, import/export, solver controls, notices, print and mobile layout. Run `yarn build && yarn test:browser`; see setup instructions in the [test file](../scripts/browser-smoke.mjs). Update assertions when intended behavior changes. |
| [`docs/ai-created-files.md`](ai-created-files.md) | [#639](https://github.com/icecream17/solver/pull/639), AI-written with owner corrections. | Record file origin, later mixed authorship and maintenance guidance. Update when a relevant new file lands on `main` or is moved. |
| [`vite.config.mjs`](../vite.config.mjs) | [#640](https://github.com/icecream17/solver/pull/640) | Production Vite configuration; keep the Pages base and output path consistent. |
| [`docs/migration-file-map.md`](migration-file-map.md) | [#640](https://github.com/icecream17/solver/pull/640) | Record old and new paths and temporary adapters as components migrate. |

## AI-assisted changes to pre-existing files

These files contain human-authored code or text with known AI-assisted edits. This records the changed files from all 11 [merged AI-labelled PRs](https://github.com/icecream17/solver/pulls?q=is%3Apr+is%3Amerged+label%3Aai) at the audit point and the explicitly AI-assisted version bump, supplemented by [#640](https://github.com/icecream17/solver/pull/640), [#643](https://github.com/icecream17/solver/pull/643), and [#645](https://github.com/icecream17/solver/pull/645). It is not a claim that every line, or all prior undisclosed assistance, is accounted for.

| Area | Files | Evidence |
| --- | --- | --- |
| Serialization | [`src/Api/Spaces/PureSudoku.ts`](../src/Api/Spaces/PureSudoku.ts), [`src/Api/Spaces/PureSudoku.test.ts`](../src/Api/Spaces/PureSudoku.test.ts) | [#607](https://github.com/icecream17/solver/pull/607), [#622](https://github.com/icecream17/solver/pull/622) |
| Test compatibility | `src/Api/Spaces/PureSudoku.test.ts`, `src/Api/Strategies/Strategies.test.tsx`, `src/App.test.tsx` | [#645](https://github.com/icecream17/solver/pull/645) |
| Solver | [`src/Api/Solver.ts`](../src/Api/Solver.ts), [`src/Api/Solver.test.tsx`](../src/Api/Solver.test.tsx) | [#623](https://github.com/icecream17/solver/pull/623), [#637](https://github.com/icecream17/solver/pull/637) |
| Keyboard and editing | [`src/keyboardListener.ts`](../src/keyboardListener.ts), [`src/Elems/MainElems/Sudoku.test.tsx`](../src/Elems/MainElems/Sudoku.test.tsx) | [#607](https://github.com/icecream17/solver/pull/607), [#621](https://github.com/icecream17/solver/pull/621) |
| Strategy controls | [`src/Elems/AsideElems/StrategyItem.tsx`](../src/Elems/AsideElems/StrategyItem.tsx), [`src/Elems/Aside.test.tsx`](../src/Elems/Aside.test.tsx) | [#635](https://github.com/icecream17/solver/pull/635) |
| Print styling | [`src/App.css`](../src/App.css), [`src/index.css`](../src/index.css), [`src/Elems/MainElems/Candidate.css`](../src/Elems/MainElems/Candidate.css) | [#636](https://github.com/icecream17/solver/pull/636) |
| CI/deployment | [`.github/workflows/build.yml`](../.github/workflows/build.yml) | [#634](https://github.com/icecream17/solver/pull/634), [#643](https://github.com/icecream17/solver/pull/643) |
| Documentation and releases | [`README.md`](../README.md), [`CHANGELOG.md`](../CHANGELOG.md), [`package.json`](../package.json), [`src/Elems/Version.tsx`](../src/Elems/Version.tsx) | [#607](https://github.com/icecream17/solver/pull/607), [#622](https://github.com/icecream17/solver/pull/622), [#638](https://github.com/icecream17/solver/pull/638), [ac0d17f](https://github.com/icecream17/solver/commit/ac0d17f3f475504e6dc432a76e0bd27578e8e5b6), [#640](https://github.com/icecream17/solver/pull/640), [#643](https://github.com/icecream17/solver/pull/643) |

The retired CRA `public/index.html` had its build-command comment updated in [#643](https://github.com/icecream17/solver/pull/643). The retired `scripts/vitest-setup.mjs` was wholly AI-written in [#645](https://github.com/icecream17/solver/pull/645).

The root [`index.html`](../index.html) added in [#640](https://github.com/icecream17/solver/pull/640) was adapted from the existing human-authored `public/index.html`, rather than written wholly by AI.

The CRA/Jest retirement also edits `.eslintrc`, `src/setupTests.ts`, `src/deprecate.test.ts`, `src/Api/Solver.test.tsx` and the existing tests/configuration above. `src/vite-env.d.ts` replaces the old CRA type reference; it is adapted from that file.

## Scope and future entries

- [`AGENTS.md`](../AGENTS.md) was written by the owner (human). Its subject is AI contributions, not its authorship. [`src/Elems/MainElems/Candidates.css`](../src/Elems/MainElems/Candidates.css)'s change in #607 was explicitly [marked human](https://github.com/icecream17/solver/commit/efd6615649da56b93d6da26e8110198a57e567e8), so it is not counted for that PR.
- [`yarn.lock`](../yarn.lock) was updated by dependency tooling as part of AI-assisted #638, #640, #645 and the CRA/Jest retirement; generated dependency output is not AI-written prose or code. Files in the closed, unmerged [#617](https://github.com/icecream17/solver/pull/617) rewrite and pending PRs are outside this inventory.
- Record whole-file AI creation when a new file enters `main`, including its path, origin PR/commit and purpose. Distinguish files adapted from human-authored code or later incorporating human-written content. For AI-assisted edits to existing files, update the second table. Continue using the `ai` label per [AGENTS.md](../AGENTS.md).
