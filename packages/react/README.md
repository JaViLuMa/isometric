# isometric-react

React components for building isometric scenes with CSS 3D transforms. It's a TypeScript rewrite of [IsometricSass](https://github.com/MorganCaron/IsometricSass) that uses CSS variables in place of Sass mixins.

Documentation: https://isometric-react-docs.vercel.app/

## Install

```sh
npm install isometric-react
```

`react` and `react-dom` 19 are peer dependencies.

## Usage

Import the stylesheet once and each component from its own entry point:

```tsx
import { Isometric } from "isometric-react/isometric";
import { IsometricCube } from "isometric-react/isometric-cube";
import { IsometricPlane } from "isometric-react/isometric-plane";
import "isometric-react/isometric.css";

export function Scene() {
  return (
    <Isometric style={{ position: "relative", width: 400, height: 400 }}>
      <IsometricPlane color="#d9d9d9" size={{ width: 12, height: 12 }} />
      <IsometricCube
        depth={3}
        position={{ top: 4, left: 4 }}
        shadow={{ distance: 1, spacingX: 0.5, spacingY: 0.5 }}
        size={{ width: 3, height: 3 }}
      >
        <IsometricCube.Side side="top" style={{ background: "#f4b860" }}>
          top
        </IsometricCube.Side>
        <IsometricCube.Side side="front-left" style={{ background: "#c9893a" }}>
          left
        </IsometricCube.Side>
        <IsometricCube.Side side="front-right" style={{ background: "#a8702b" }}>
          right
        </IsometricCube.Side>
      </IsometricCube>
    </Isometric>
  );
}
```

`Isometric` renders a container with an inner element that holds the projection. The inner element is centered with absolute positioning, so give the container a size and `position: relative`. `className` goes on the inner element and every other prop goes on the container.

## Components

| Component | Import from | Required props |
| --- | --- | --- |
| `Isometric` | `isometric-react/isometric` | none |
| `IsometricPlane` | `isometric-react/isometric-plane` | `size` |
| `IsometricCube`, `IsometricCube.Side` | `isometric-react/isometric-cube` | `size` and `depth` on the cube, `side` on each side |
| `IsometricGrid` | `isometric-react/isometric-grid` | `size` |

A cube's sides have no background of their own, so style them with `className` or `style`. `IsometricCube.Side` renders nothing without children; leave out the sides you don't need.

`IsometricGrid` draws a grid of square cells. `size` is the length of one cell, `sizeMultiplier={{ width, height }}` is the number of cells in each direction (1 by default), and `lineweight` is the line thickness (`1px` by default). A plain number for `lineweight` is a percentage of a cell.

The optional props:

| Prop | Shape | Plane | Cube | Grid |
| --- | --- | --- | --- | --- |
| `position` | `{ top?, left?, elevation? }` | yes | yes | yes |
| `shadow` | `{ distance, spacingX, spacingY }` | yes | yes | yes |
| `shadowAnimation` | `{ from, to, spacingX, spacingY, delay?, duration?, options? }` | yes | yes | yes |
| `rotation` | `{ from, to, delay?, duration? }` | yes | yes | yes |
| `border` | `{ size?, style?, color? }` | yes | yes | no |
| `edge` | `{ depth?, color? }` | yes | no | no |
| `color` | CSS color, `#000` by default | yes | no | yes |

A cube's `border` is drawn on its sides, not on other elements inside the cube.

Plain numbers get a default unit: rem for sizes, positions and shadow distances, px for border size and edge depth, degrees for rotation, seconds for delays and durations, and percent for grid line weight. Strings that only contain a number get the same unit, so `depth="2"` and `depth={2}` do the same thing. Other strings are used as written, so `"40px"` or `"2em"` work too.

Every component accepts an `as` prop to change the element it renders, forwards its `ref`, and passes other props through to the element.

## Development

Run these in `packages/react` after `pnpm install` at the repo root:

| Command | What it does |
| --- | --- |
| `pnpm build` | Builds `dist` with tsdown and copies `isometric.css` from `isometric-core` |
| `pnpm dev` | The same build in watch mode |
| `pnpm play` | Starts the Vite playground in `playground/` |
| `pnpm typecheck` | Runs `tsc --noEmit` |
| `pnpm release` | Bumps the version with bumpp and publishes to npm |

The build copies the stylesheet out of `isometric-core/dist`, so build `isometric-core` first (`pnpm build` at the repo root does both in order). The playground imports the components from `dist`, so keep `pnpm dev` running while you use `pnpm play`.
