# AI-created files

An inventory of whole files created by AI, not a list of every file that AI has edited. The audit covers the files tracked on `main` at [b776e34](https://github.com/icecream17/solver/commit/b776e34fd413a1dab2f5284b7331be2e92f26b64), after #638 (2026-12-31). “Confirmed” means there is evidence of whole-file AI authorship at creation; it does not mean nobody reviewed, directed or later edited the file.

## Confirmed AI-created files

| File | Origin | Purpose and maintenance |
| --- | --- | --- |
| [`scripts/browser-smoke.mjs`](../scripts/browser-smoke.mjs) | [#638](https://github.com/icecream17/solver/pull/638), explicitly AI-generated | Optional Playwright check of the production build served under `/solver/`. Covers keyboard focus/editing, prompts and serialization, strategy state, error notices, print and mobile layout. Run `yarn build && yarn test:browser`; see the [README](../README.md#production-browser-smoke-test) for Chromium setup and alternate build directories. Update the assertions when the corresponding intended behavior changes. |
| [`docs/ai-created-files.md`](ai-created-files.md) | [#639](https://github.com/icecream17/solver/pull/639), AI-written with this inventory | Keep file origin, subsequent mixed authorship, and maintenance guidance visible. Update when a relevant new file lands on `main` or is moved. |

## Other possible AI-created files (unconfirmed or mixed)

These are documented separately so an AI contribution is not mistaken for proof that all of the file is AI-written.

| File | Evidence and status | Purpose and maintenance |
| --- | --- | --- |
| [`docs/existing-behavior.md`](existing-behavior.md) | Added in [#619](https://github.com/icecream17/solver/pull/619), expanded in [#620](https://github.com/icecream17/solver/pull/620). AI-assisted; initial whole-file authorship is not explicitly recorded. The current file includes [human-proposed wording](https://github.com/icecream17/solver/pull/619#discussion_r4529029766) incorporated in [6595d7f](https://github.com/icecream17/solver/commit/6595d7f8794c7a02e105d69d286068b12d8f1601). | Navigation map for the incremental migration, linking implementation to existing tests and prior documentation. Keep links and descriptions aligned with the shipped app; do not treat observations as the desired behavior specification. |
| [`src/keyboardListener.test.ts`](../src/keyboardListener.test.ts) | Created in [5973f65](https://github.com/icecream17/solver/commit/5973f65198f208750bb5a80c9c08b6c895ace84e) and revised in [1c0ca1f](https://github.com/icecream17/solver/commit/1c0ca1fbd34b0ad8ebfe5ecb09a703e413e7197b). The commits do not disclose whether the whole file was AI-written. | Tests key-cancellation events on window blur/context menus and keeping modifiers when focus moves. Keep these tests synchronized with the intended keyboard behavior; run them with `yarn test --watchAll=false --runInBand keyboardListener.test.ts`. |
| [`AGENTS.md`](../AGENTS.md) | Created in [0788886](https://github.com/icecream17/solver/commit/07888860db6ee1a231228a21f11f0e644304572f). A file of instructions for AI is not itself evidence of AI authorship. | The owner's contributing guidelines. Follow them; change them only as directed by the owner. |

## Scope and future entries

- Git history was checked for whole-file additions; no other current files were confirmed as wholly AI-created. An `ai` label identifies AI assistance at PR level, not authorship of every file in that PR. An owner-account commit alone is not proof of either human or AI authorship.
- Existing app files modified by AI (for example, `Solver.ts`), machine-generated dependency lockfiles, and files present only in the closed, unmerged [#617](https://github.com/icecream17/solver/pull/617) rewrite are not counted as confirmed AI-created files.
- For a new whole-file AI creation, record its path, creation PR/commit, and purpose here once it enters `main`. If an AI-created file is adapted from human-authored code or later incorporates human-written content, distinguish that from pure AI authorship. Preserve the `ai` label as required by [AGENTS.md](../AGENTS.md).
