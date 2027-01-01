# solver

[![codecov](https://codecov.io/gh/icecream17/solver/branch/main/graph/badge.svg?token=FOcsmxUx91)](https://codecov.io/gh/icecream17/solver)
[![build](https://github.com/icecream17/solver/workflows/build/badge.svg)](https://github.com/icecream17/solver/actions)
[![CodeFactor](https://www.codefactor.io/repository/github/icecream17/solver/badge/main)](https://www.codefactor.io/repository/github/icecream17/solver/overview/main)

A simple sudoku solver I made. This is inspired by <https://sudokuwiki.org/>.

## how to install / starting development

[Install node](https://nodejs.org/), it comes with npm.

If there's a "not recognized" error, search stackoverflow about adding node to path.

`npm install -g yarn`

`yarn`

Congrats! You've installed all the dependencies!

You can try the current dev code with `yarn start`

## production build

```sh
yarn build
yarn preview
```

Vite builds into `dist/` using `index.html`; Pages deploys that directory.
CRA still runs `yarn start` and Jest during the migration. For the temporary CRA
production fallback, use `yarn build:cra` (output `build/`) and `yarn analyze:cra`.

## production browser smoke test

The regular tests cover behavior in detail. A small Chromium smoke test exercises
the built app at its GitHub Pages path (`/solver/`), including keyboard focus,
multi-cell editing, import/export, strategy controls, notices and print/mobile layout.

After installing dependencies:

```sh
yarn playwright install chromium
yarn build
yarn test:browser
```

The test serves the existing build locally and closes the browser and server when
finished. It defaults to `dist/`; test the CRA fallback with `yarn test:browser build`.
If the browser download is unavailable, the test can use an installed Chromium
via the `CHROMIUM_EXECUTABLE_PATH` environment variable.
It checks mobile stacking, not touch editing or exact screenshots. It is optional
and does not change the deployed build or the normal test suite.

## file structure

Hopefully the folders are helpful and the code is clear enough.\
If you have any feedback feel free to post an issue or something.

For example, the actual code is in `src\`, and the strategies are in `src\Api\Strategies`.

### Idea: Separate this repo into 4 packages

1. core / shared stuff
2. sudoku (and related react components)
3. solver api
4. website (all combined together)

Plus, at some point I'd want to support variants: <https://github.com/dclamage/SudokuSolver>

## yarn

This project uses yarn. It's probably also possible to install with npm.

## Silly dependency note

The temporary CRA build has a mysterious error when compiling:

```
TypeError: Cannot set property mark of #<Object> which has only a getter
    at Object.connectTypeScriptPerformance (.\solver\node_modules\fork-ts-checker-webpack-plugin\lib\typescript-reporter\profile\TypeScriptPerformance.js:12:36)
    at createTypeScriptReporter (.\solver\node_modules\fork-ts-checker-webpack-plugin\lib\typescript-reporter\reporter\TypeScriptReporter.js:40:49)
    at Object.<anonymous> (.\solver\node_modules\fork-ts-checker-webpack-plugin\lib\reporter\rep
```

This is some incompatibility between `create-react-app` > `fork-ts-checker-webpack-plugin` and Typescript 5, but it does
not seem to affect anything. According to Copilot:

> The error occurs in the performance profiling code of the plugin, which is not critical for the actual type-checking process. As a result, the type-checking and build process continue to work correctly despite the error.

## Node version

Node runs the development, build and test tools, not the browser app. CI uses Node 24 or newer; Vite declares its own Node requirement.
