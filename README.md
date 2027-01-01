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

You can try the current dev code with `yarn start` (open the local URL Vite prints).

## production build

```sh
yarn build
yarn preview
```

Vite builds into `dist/` using `index.html`; Pages deploys that directory.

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

## Node version

Node runs the development, build and test tools, not the browser app. CI uses Node 24 or newer; Vite declares its own Node requirement.
