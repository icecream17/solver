# First rewrite vs current migration

AI-written comparison, not a feature specification. The baseline is [the final #617 snapshot][first] (closed without merging) versus [main after #640][current]. [#618][plan] now favors a mostly behavior-preserving, file-first port, with deliberate changes reviewed separately. This ledger supplements the [33 design choices][choices]: it records what actually differs, rather than reconsidering every decision before porting.

**Status:** Present = already in main; Partial = some behavior is present; Port = relevant to the migration itself; Later = separate feature; Restudy = the old implementation is not necessarily the right one. Update statuses after merges; revisit remaining product choices after parity. The old branch is reference material, not a target to reproduce wholesale.

| Area (#618 reference) | First rewrite (#617) | Main after #640 | Status / after parity |
| --- | --- | --- | --- |
| Core ownership (R1–2) | Plain solver core and authoritative reactive workspace; cells render data instead of holding solver state. | Sudoku still registers React cell instances; solver reads/writes them. | Port: separate data from view while preserving algorithms. |
| Atomic solver runs (R3) | Step/Go return snapshots; failed attempts roll back. | Mutates live board synchronously and queues overlapping Steps. | Port: establish an appropriate state boundary; do not assume the old worker is required. |
| Strategy catalog (R4) | Unified names, order, functions, links and requirements. | Class-based strategies and UI metadata still span multiple files. | Port: consolidate where useful during the core conversion. |
| Strategy switches (R5) | Toggle resets scanning/caches; candidate propagation runs again as needed. | #635 preserves disabled switches across tabs; #637 fixes re-enabled candidate propagation. No equivalent cursor reset on every toggle. | Partial: retain fixes; test whether remaining cursor/cache differences matter. |
| Undo/Redo (R6–10) | Board-action history, no-op suppression, snapshot restore and limit of 100. | Per-cell previous-candidate Undo; no equivalent action history. | Later: sound Undo and no-op behavior; decide granularity, limit and restored metadata. Redo was proposed separately, not implemented in #617. |
| Intent of nine candidates (R11) | Explicit candidate editing distinguished from fresh entry. | Cell selection/editing still depends on candidate count and pretend state. | Restudy: retain current behavior where intentional; test transition cases. |
| Responsiveness and cancellation (R12–15) | Fresh Web Worker per Step/Go, cancellation, stale-response protection, busy-state and edit rules. | Synchronous main-thread runs; no worker protocol. | Restudy: measure expensive solves first; avoid per-Step startup costs by default. Any async design needs stale-result guards. |
| Candidate entry & keyboard (R16–17) | Touch controls, keyboard navigation/selection, focus-loss handling, Ctrl/Command support. | Existing keyboard navigation and multi-edit; #607 cancellation notifications and #621 regression coverage. No equivalent touch pad or complete shortcut parity. | Partial: preserve existing input; revisit touch UI and shortcut gaps separately. |
| Persistent controls (R18) | Shared puzzle toolbar, results/state survive navigation, solving buttons retain focus. | Solve controls under strategies; Clear/Import/Export under tools. Switch state persistence fixed in #635. | Later: consider toolbar, result persistence and focus treatment separately. |
| Transfers (R19–20) | Native dialog, opener focus restored, inline invalid-import feedback without losing board, both export strings together. | Custom alert dialogs; queued exports; reset/import path. #622 implements no terminal newline. | Partial: newline fixed; dialog/error behavior is independent UX work. |
| Solve/validation status (R21) | Inline nonblocking messages. | Queued notices; error boundary/retry exists separately. | Later: revisit notice placement without changing validation rules. |
| Solver annotations (R22–23) | Serializable cell annotations derived from snapshots; accessible differences. | Candidate classes and previous-candidate data on cells; existing green/yellow precedence. | Port: preserve observable precedence; represent annotations without view instances. |
| Explanations (R24–26) | Recorded affected cells and generated messages; manual edits reset old explanation state; altered elimination styling. | Strategy messages and candidate differences; no comprehensive reasoning model. | Restudy: [owner's critique][explanations] rules out treating generated cell lists as genuine proofs. Useful lists may remain; decide reset/producer attribution and styling. |
| Responsive layout (R27) | Fluid centered columns, board-relative font sizing, stable scrollbar gutter. | Fixed-rem typography and existing responsive grid. | Later: compare visual behavior at actual viewport sizes, not wholesale CSS replacement. |
| Strategy list styling (R28) | Reserved checkbox/number/name/result columns, centered numbers, current/disabled styling. | Existing strategy rows and CSS. | Later: compare visual review notes; adopt only worthwhile refinements. |
| Print/RTL/accessibility (R29) | Puzzle-only print, suppressed selection/error colors, logical borders/forced-color marker. | #636 fixes print contrast/grid; existing RTL selectors. | Partial: keep fixes; compare remaining print/accessibility refinements. |
| Build and deployment (R30) | Svelte 5 + Vite replaces CRA; Pages deployment simplified. | #640 adds parallel React/Vite 8 build; production build still CRA; #634 restricts deployment to main/Ubuntu. | Port: production Vite first, then Svelte. Not counted complete until merged. |
| Tests and benchmarks (R31) | Vitest, native browser tests, type/lint/format checks and separate dense-board benchmark. | Existing CRA/Jest tests; #638 adds production browser smoke; [behavior inventory][behavior] covers migration contracts. | Partial: preserve tests and migrate tooling incrementally; reevaluate targeted benchmark. |
| Package/tooling churn (R32) | Switched Yarn to npm, broad reformatting and Node/tooling changes. | Yarn lockfile retained; #640 parallel Vite uses no minimum Node version in package metadata. | Restudy: no blanket package-manager or formatting change required by rewrite. |
| Assets (R33) | Retired unused CRA assets; retained favicon and GitHub corner/privacy behavior. | Existing CRA assets still present; favicon/link safeguards remain. | Port: remove obsolete assets after cutover, retaining meaningful public assets. |

Neither version adds Sudoku variants or a guessing solver; those are not unfinished differences. The first rewrite's [migration notes][oldnotes], [solver contract][oldcontract] and [review][review] explain the implementation, but not all of those decisions were accepted.

[first]: https://github.com/icecream17/solver/tree/a0483a644134ffbfe07462136f6b1fa2367261a8
[current]: https://github.com/icecream17/solver/tree/1dceabb9f258dd37245b52f16a58ac0c709d55e3
[plan]: https://github.com/icecream17/solver/issues/618
[choices]: https://github.com/icecream17/solver/issues/618#issuecomment-6780855752
[oldnotes]: https://github.com/icecream17/solver/blob/a0483a644134ffbfe07462136f6b1fa2367261a8/docs/svelte-rewrite.md
[oldcontract]: https://github.com/icecream17/solver/blob/a0483a644134ffbfe07462136f6b1fa2367261a8/docs/solver-contract.md
[review]: https://github.com/icecream17/solver/pull/617
[explanations]: https://github.com/icecream17/solver/pull/617#discussion_r4419621740
[behavior]: ./existing-behavior.md
