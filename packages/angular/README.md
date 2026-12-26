# isometric-angular workspace

Angular CLI workspace for the `isometric-angular` library. The library lives in [`projects/isometric-angular`](projects/isometric-angular), and its [README](projects/isometric-angular/README.md) is the one that ships to npm with usage docs.

## Layout

The library is split into ng-packagr entry points. Every folder under `projects/isometric-angular` that has an `ng-package.json` becomes its own import path:

| Folder               | Import path                            | Contents                                                    |
| -------------------- | -------------------------------------- | ----------------------------------------------------------- |
| `src`                | `isometric-angular`                    | `Isometric`, `getCellPosition` and the option types         |
| `isometric-plane`    | `isometric-angular/isometric-plane`    | `IsometricPlane`                                            |
| `isometric-polygon`  | `isometric-angular/isometric-polygon`  | `IsometricPolygon`                                          |
| `isometric-cube`     | `isometric-angular/isometric-cube`     | `IsometricCube` and the `IsometricCubeSide` directive       |
| `isometric-grid`     | `isometric-angular/isometric-grid`     | `IsometricGrid`                                             |
| `isometric-ball`     | `isometric-angular/isometric-ball`     | `IsometricBall`                                             |
| `isometric-cylinder` | `isometric-angular/isometric-cylinder` | `IsometricCylinder`                                         |
| `isometric-pyramid`  | `isometric-angular/isometric-pyramid`  | `IsometricPyramid` and the `IsometricPyramidSide` directive |
| `isometric-ramp`     | `isometric-angular/isometric-ramp`     | `IsometricRamp` and the `IsometricRampSide` directive       |
| `isometric-roof`     | `isometric-angular/isometric-roof`     | `IsometricRoof` and the `IsometricRoofSide` directive       |
| `isometric-prism`    | `isometric-angular/isometric-prism`    | `IsometricPrism` and the `IsometricPrismSide` component     |
| `core`               | `isometric-angular/core`               | signal helpers shared by the components, plus types         |

The helpers in `core` (`isometricSize`, `isometricPosition` and the rest) wrap the `isometric-core` variable functions in `computed()` so the components get CSS variables as signals. They're exported with a `ɵ` prefix because they're internal and not part of the public API.

The component stylesheets only `@import` files from `isometric-core/styles`, so the CSS has a single source shared with the React package. Components use `ViewEncapsulation.None`, which makes those styles global once the component renders.

`isometric-core` is a regular dependency of the library and is listed under `allowedNonPeerDependencies` in `ng-package.json`. ng-packagr can't bundle code from outside the project, so core has to be installed next to the library as its own package.

## Commands

Run these in `packages/angular` after `pnpm install` at the repo root:

| Command      | What it does                                                  |
| ------------ | ------------------------------------------------------------- |
| `pnpm build` | Production build of the library into `dist/isometric-angular` |
| `pnpm watch` | Development build that rebuilds on every change               |
| `pnpm lint`  | Runs ESLint on the library source                             |

The library imports `isometric-core` from its `dist` folder, so build core first with `pnpm --filter isometric-core build`, or run `pnpm build` at the repo root to build everything in order.

Code here is formatted with Prettier (see `.prettierrc.json`). The Biome config at the repo root skips this folder.
