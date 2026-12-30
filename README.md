# isometric

Isometric CSS components for React, Angular and Svelte. All three libraries are TypeScript rewrites of Morgan Caron's [IsometricSass](https://github.com/MorganCaron/IsometricSass) that swap the Sass mixins for CSS variables. They share their styles, types and variable logic through `isometric-core`.

## Packages

| Package | Source | npm | Docs |
| --- | --- | --- | --- |
| `isometric-react` | [`packages/react`](packages/react) | [isometric-react](https://www.npmjs.com/package/isometric-react) | [isometric-docs.vercel.app](https://isometric-docs.vercel.app/?framework=react) |
| `isometric-angular` | [`packages/angular/projects/isometric-angular`](packages/angular/projects/isometric-angular) | [isometric-angular](https://www.npmjs.com/package/isometric-angular) | [isometric-docs.vercel.app](https://isometric-docs.vercel.app/?framework=angular) |
| `isometric-svelte` | [`packages/svelte`](packages/svelte) | [isometric-svelte](https://www.npmjs.com/package/isometric-svelte) | [isometric-docs.vercel.app](https://isometric-docs.vercel.app/?framework=svelte) |
| `isometric-core` | [`packages/core`](packages/core) | [isometric-core](https://www.npmjs.com/package/isometric-core) | [isometric-docs.vercel.app](https://isometric-docs.vercel.app), [README](packages/core/README.md) |

For an app, install the package for your framework. It brings `isometric-core` with it. You only need `isometric-core` on its own to write a wrapper for another framework or to use the plain CSS.

## What's in each framework package

Every package has the same eleven pieces: a root container that applies the isometric projection and sets the angle you see the scene from, planes that lie flat or stand up as walls and can be rectangles, circles or rounded rectangles, flat polygons with as many sides as you want, cubes whose six sides you fill with your own content, pyramids, ramps and gable roofs whose five sides work the same way, upright prisms with as many walls as you want that can also close to a point, grids drawn with CSS gradients, balls shaded from a single color, and cylinders shaded the same way that can hold your own content on top.

Any shape can be positioned (top, left and elevation) and cast a static or animated shadow. Planes, polygons, cubes, pyramids, ramps, roofs, prisms and grids can also rotate in a loop. Planes, polygons, cubes, pyramids, ramps, roofs and prisms can have a border, and each side of a pyramid, a ramp, a roof or a prism can have its own. Planes and polygons can also have an edge, a darker layer underneath that makes them look thick.

## Repository layout

```
packages/
  core/                          isometric-core: CSS, types and CSS variable helpers
  react/                         isometric-react, plus a Vite playground
  angular/                       Angular CLI workspace
    projects/isometric-angular/  the isometric-angular library
  svelte/                        isometric-svelte, plus a SvelteKit playground
```

## Development

You need Node and pnpm. Building the Svelte package takes Node 24.22 or a newer 24 release, or Node 26.9 or newer. The `packageManager` field in `package.json` pins pnpm 12.29.0.

```sh
pnpm install
pnpm build
```

`pnpm build` runs `build` in every package. pnpm orders the run by dependencies, so `isometric-core` is built before the React, Angular and Svelte packages, which all read its `dist` folder.

To work on one package, filter by its name:

```sh
pnpm --filter isometric-core test
pnpm --filter isometric-react play
pnpm --filter isometric-svelte dev
```

The other scripts are in each package's `package.json`, and the Angular workspace has [its own README](packages/angular/README.md).

The React playground imports the components from `dist`, so keep `pnpm --filter isometric-react dev` running while you use it. The Svelte playground imports them from `src/lib`, so your changes show up right away.

`core` and `react` are linted and formatted with Biome. The root `biome.json` skips `packages/angular` and `packages/svelte`, which have their own ESLint and Prettier setups.

Releases use [Changesets](https://github.com/changesets/changesets) and run from the repo root. Add a changeset with `pnpm changeset`, apply the version bumps with `pnpm changeset version`, then `pnpm release` builds every package and publishes to npm.

## License

MIT. See [LICENSE](LICENSE), which keeps the original IsometricSass copyright next to this project's.
