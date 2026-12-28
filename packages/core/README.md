# isometric-core

The framework-free part of `isometric-react`, `isometric-angular` and `isometric-svelte`: the stylesheets, the TypeScript types for every option, and small functions that turn those options into CSS custom properties.

Documentation: https://isometric-docs.vercel.app

Apps normally don't install it directly, since every framework package depends on it. Use it when you're writing a wrapper for another framework or want to set the classes and variables by hand.

If you do need it directly: `pnpm add isometric-core`.

## How it works

Each shape is an element with a class such as `isometric-plane`. Optional features are extra classes on the same element (`isometric-position`, `isometric-shadow` and so on). The CSS reads its numbers from custom properties on that element, and the `get*Variables` functions build those properties from plain objects:

```ts
import { getPositionVariables, getSizeVariables } from "isometric-core";

getSizeVariables({ width: 10, height: 6 }, "plane");
// { "--isometric-plane-width": "10rem", "--isometric-plane-height": "6rem" }

getPositionVariables({ top: 2, left: "40px" });
// {
//   "--isometric-position-top": "2rem",
//   "--isometric-position-left": "40px",
//   "--isometric-position-elevation": "0rem",
// }
```

Numbers get a default unit, and so do strings that only contain a number, such as `"2"`. Other strings are used as written. Put the result in the element's inline style and add the matching class:

```html
<div
  class="isometric-plane isometric-position"
  style="--isometric-plane-width: 10rem; --isometric-plane-height: 6rem; --isometric-position-top: 2rem; --isometric-position-left: 40px"
></div>
```

## Styles

```ts
import "isometric-core/isometric.css";
```

`isometric.css` is every stylesheet in one minified file. The separate files are exported too:

| File | Classes |
| --- | --- |
| `isometric-core/styles/container.css` | `isometric-container`, `isometric` |
| `isometric-core/styles/plane.css` | `isometric-plane`, `isometric-plane-wall-left`, `isometric-plane-wall-right`, `isometric-plane-circle`, `isometric-plane-rounded` |
| `isometric-core/styles/polygon.css` | `isometric-polygon`, `isometric-polygon-face`, `isometric-polygon-line` |
| `isometric-core/styles/cube.css` | `isometric-cube` and the six side classes |
| `isometric-core/styles/grid.css` | `isometric-grid` |
| `isometric-core/styles/ball.css` | `isometric-ball` |
| `isometric-core/styles/cylinder.css` | `isometric-cylinder`, `isometric-cylinder-cap` |
| `isometric-core/styles/pyramid.css` | `isometric-pyramid` and the five side classes |
| `isometric-core/styles/ramp.css` | `isometric-ramp`, the five side classes and the four direction classes |
| `isometric-core/styles/roof.css` | `isometric-roof`, the five side classes and the two direction classes |
| `isometric-core/styles/prism.css` | `isometric-prism`, `isometric-prism-tapered`, `isometric-prism-wall`, `isometric-prism-top`, `isometric-prism-bottom`, `isometric-prism-line` |
| `isometric-core/styles/utilities.css` | `isometric-border`, `isometric-edge`, `isometric-position`, `isometric-rotation`, `isometric-shadow`, `isometric-shadow-animation` |

The React and Svelte packages ship a copy of `isometric.css`. The Angular components `@import` the separate files from their own stylesheets.

A scene is an `isometric-container` element with an `isometric` element inside it, and the shapes go inside that. The `isometric` element is centered with absolute positioning, so give the container a size and `position: relative`.

## Variable helpers

| Function | Variables it sets | Units for numbers |
| --- | --- | --- |
| `getSizeVariables(size, element)` | `--isometric-{element}-width`, `--isometric-{element}-height` | rem |
| `getPolygonVariables(polygon)` | `--isometric-plane-width`, `--isometric-plane-height`, `--isometric-polygon-sides`, `-outline` | rem, none for `sides` |
| `getPrismVariables(prism)` | `--isometric-prism-sides`, `-size`, `-top-size`, `-depth`, `-outline` | rem, none for `sides` |
| `getPositionVariables(position)` | `--isometric-position-top`, `-left`, `-elevation` | rem |
| `getBorderVariables(border, suffix?)` | `--isometric-border-size`, `-style`, `-color` | px |
| `getEdgeVariables(edge)` | `--isometric-edge-depth`, `--isometric-edge-color` | px |
| `getShadowVariables(shadow)` | `--isometric-shadow-distance` and the shadow spacing variables | rem |
| `getShadowAnimationVariables(shadowAnimation)` | the shadow variables plus `--isometric-shadow-animation-*` | rem for distances, s for timing |
| `getRotationVariables(rotation)` | `--isometric-rotation-from`, `-to`, `-delay`, `-duration` | deg for angles, s for timing |

`getSizeVariables` takes one value for both sides or `{ width, height }`. Use it with `"cube"`, `"plane"`, `"pyramid"`, `"ramp"` or `"roof"`. Its type also accepts `"grid"`, but a grid's width and height are cell counts rather than lengths, so the grid components set those variables themselves.

`getPrismVariables` takes `{ sides, size, depth, topSize? }`, and `topSize` is the same as `size` by default. It throws a `RangeError` if `sides` isn't a whole number of 3 or more. `--isometric-prism-outline` is the list of the base's corners that `clip-path` needs. `getPolygonVariables` takes `{ sides, size }`, checks `sides` the same way and gives a polygon the same outline.

The other helpers return `undefined` when you pass `undefined`, which tells a wrapper to leave the matching class off.

Cubes read `--isometric-border-size-cube` and the matching style and color variables, so pass `"-cube"` as the suffix to `getBorderVariables` for a cube. Pyramids do the same with `"-pyramid"`, ramps with `"-ramp"`, roofs with `"-roof"`, prisms with `"-prism"` and polygons with `"-polygon"`. Put the result on a single side instead to give that side its own border.

Missing fields fall back to these defaults: border style `solid` and color `#000`, edge color `#fff`, rotation and shadow animation duration `1s`, delays `0s`. A shadow animation's `options` string is appended to the CSS `animation` shorthand, so it accepts values like `infinite alternate`. It defaults to `normal`.

`getCorrectValue(value, unit = "rem")` is the unit helper behind all of them. It adds the unit to numbers and numeric strings, returns other strings unchanged, and turns `undefined`, `0` and `""` into `0` plus the unit.

`getCellPosition(cell, tile)` turns a cell of a grid into a `Position` for `getPositionVariables`. A cell is `{ x, y, z? }`: `x` counts tiles along `left`, `y` along `top`, and `z` counts levels up from the floor. `tile` is the length of one tile, as a number or a CSS length, but not a percentage:

```ts
getCellPosition({ x: 2, y: 1, z: 1 }, 4);
// { top: 4, left: 8, elevation: 8 }

getCellPosition({ x: 2, y: 1, z: 1 }, "40px");
// { top: "calc(40px * 1)", left: "calc(40px * 2)", elevation: "calc(40px * 2)" }
```

A few variables have no helper because the components set them directly: `--isometric-cube-depth`, `--isometric-plane-color`, `--isometric-grid-size`, `--isometric-grid-color`, `--isometric-grid-lineweight`, `--isometric-grid-width`, `--isometric-grid-height`, `--isometric-ball-size`, `--isometric-ball-color`, `--isometric-cylinder-size`, `--isometric-cylinder-depth`, `--isometric-cylinder-color`, `--isometric-pyramid-depth`, `--isometric-ramp-depth`, `--isometric-roof-depth`, `--isometric-polygon-side` and `--isometric-prism-side`.

`--isometric-plane-radius` isn't set by a helper or a component. It's the corner radius of rounded planes, `1rem` by default, and it's there for users to override.

`CUBE_SIDE_CLASSES` maps each side name (`top`, `front-left`, `front-right`, `bottom`, `back-left`, `back-right`) to its class, for example `"front-left"` to `"isometric-cube-front-left"`. `PYRAMID_SIDE_CLASSES`, `RAMP_SIDE_CLASSES` and `ROOF_SIDE_CLASSES` do the same for pyramids, ramps and roofs, which have every side except `top`. `PRISM_SIDE_CLASSES` has the keys `wall`, `top` and `bottom`: every wall of a prism has the same class, and `--isometric-prism-side` is its number, starting at 1.

`PLANE_ORIENTATION_CLASSES` does the same for planes: `wall-left` and `wall-right` map to the classes that stand a plane up as a wall, and `floor` maps to `undefined` because a flat plane needs no extra class. A wall needs its orientation class and `isometric-plane` on the same element. Give it lengths for its width and height, since the wall styles calculate with them and percentages don't work there.

`RAMP_DIRECTION_CLASSES` maps `front-left`, `front-right`, `back-left` and `back-right` to the classes that set which way a ramp faces, for example `"front-left"` to `"isometric-ramp-facing-front-left"`. `ROOF_DIRECTION_CLASSES` does the same for roofs, which only have `front-left` and `front-right`.

`PLANE_SHAPE_CLASSES` maps `circle` and `rounded` to the classes that change a plane's outline, and `rect` to `undefined`. The shape classes only set `border-radius`, which the edge and shadow inherit, so they can be combined with the orientation classes.

`isometric-polygon` turns a plane into a polygon with equal sides. Add it next to `isometric-plane` and take the variables from `getPolygonVariables`. It needs one child with the class `isometric-polygon-face`, which is the part you see. With 3 sides, it looks like this:

```html
<div
  class="isometric-plane isometric-polygon"
  style="--isometric-plane-width: 6rem; --isometric-plane-height: 6rem; --isometric-plane-color: #4c8dff; --isometric-polygon-sides: 3; --isometric-polygon-outline: 6.699% 75.000%, 50.000% 0.000%, 93.301% 75.000%"
>
  <div class="isometric-polygon-face"></div>
</div>
```

Only the face, the edge and the shadow are cut out with a `clip-path`. On the polygon itself it would flatten everything inside, so raised children would lose their elevation. To give a polygon a border, set the variables from `getBorderVariables(border, "-polygon")` instead of adding `isometric-border`, and put a child with the class `isometric-polygon-line` in the face for every side, numbered from 1 with `--isometric-polygon-side`. The orientation classes, `isometric-edge`, `isometric-shadow` and `isometric-rotation` work like on a plane, but the shadow has a sharp edge.

The polygon itself has `pointer-events: none`, so its empty corners don't catch clicks. Clicks on the face still reach handlers on the polygon.

`isometric-ball` lies on the floor and holds the ball's position and shadow, and its `::before` is the ball: a shaded circle that faces the viewer. To face the viewer, it undoes the angles that `container.css` sets on `isometric`, so if you change one, change the other. Give `--isometric-ball-size` a length, because percentages don't work there. Don't add `isometric-border`, `isometric-edge` or `isometric-rotation` to a ball. The border would be drawn on the floor, the edge needs the same `::before`, and rotation would turn the circle away from the viewer.

`isometric-cylinder` lies on the floor and holds the cylinder's position and shadow. It needs one child with the class `isometric-cylinder-cap`, which is the top cap. Anything inside that child sits on top of the cylinder:

```html
<div
  class="isometric-cylinder"
  style="--isometric-cylinder-size: 4rem; --isometric-cylinder-depth: 5rem; --isometric-cylinder-color: #e4572e"
>
  <div class="isometric-cylinder-cap"></div>
</div>
```

`--isometric-cylinder-size` is the diameter and `--isometric-cylinder-depth` is the height. Give both a length, because percentages don't work there. The `::before` of `isometric-cylinder` is the bottom cap, and the `::before` of `isometric-cylinder-cap` is the wall: a flat rectangle through the middle that faces the viewer, with a gradient that makes it look round. Both undo the Z angle that `container.css` sets on `isometric`, so if you change one, change the other. The wall has to come after both caps in the document, or browsers can show a thin line across the top cap.

Don't add `isometric-border`, `isometric-edge` or `isometric-rotation` to a cylinder. The border would be drawn around the bottom cap, the edge needs the same `::before`, and rotation would turn the wall away from the viewer.

`isometric-pyramid` lies on the floor and holds the pyramid's position, shadow and rotation. Its sides are child elements with the side classes:

```html
<div
  class="isometric-pyramid"
  style="--isometric-pyramid-width: 6rem; --isometric-pyramid-height: 6rem; --isometric-pyramid-depth: 5rem"
>
  <div class="isometric-pyramid-front-left" style="background: #e4572e"></div>
  <div class="isometric-pyramid-front-right" style="background: #b23a17"></div>
</div>
```

`--isometric-pyramid-width` and `--isometric-pyramid-height` are the base, and `--isometric-pyramid-depth` is how high the tip is. Give all three a length, because percentages don't work there. Every slope stands on its bottom edge and leans in to the tip: `hypot()` gives its length and `atan2()` its angle. A `clip-path` cuts it into a triangle, which also makes everything inside it flat, so raised children lose their elevation.

A CSS border can't follow the slanted edges, so the `::before` and `::after` of each slope draw them as two lines from the tip to the bottom corners. They read the same border variables as the side, so every border style works.

`isometric-ramp` works like a pyramid, but it also needs a direction class on the same element:

```html
<div
  class="isometric-ramp isometric-ramp-facing-front-left"
  style="--isometric-ramp-width: 5rem; --isometric-ramp-height: 5rem; --isometric-ramp-depth: 3rem"
>
  <div class="isometric-ramp-front-left" style="background: #f4b860"></div>
  <div class="isometric-ramp-front-right" style="background: #a8702b"></div>
</div>
```

`--isometric-ramp-width` and `--isometric-ramp-height` are the base, and `--isometric-ramp-depth` is the height of the tall end. Give all three a length. Every side starts as an upright wall. The direction class then leans the side it names back into the slope and cuts the two sides next to it into triangles. It only reaches direct children of the ramp, so don't put other elements around the sides. Only the triangles have a `clip-path`, so raised children on the slope keep their elevation. The `::after` of each triangle draws its slanted border.

`isometric-roof` works like a ramp and needs a direction class too:

```html
<div
  class="isometric-roof isometric-roof-facing-front-left"
  style="--isometric-roof-width: 7rem; --isometric-roof-height: 6rem; --isometric-roof-depth: 3rem"
>
  <div class="isometric-roof-front-left" style="background: #e4572e"></div>
  <div class="isometric-roof-front-right" style="background: #d9bf94"></div>
</div>
```

`--isometric-roof-width` and `--isometric-roof-height` are the base, and `--isometric-roof-depth` is the height of the ridge. Give all three a length. The direction class sets `--isometric-roof-half-span`, the distance from the ridge to the bottom edge of a slope seen from above, and the length and the angle of the slopes follow from that. It leans the side it names and the opposite one in to the ridge, and cuts the other two into triangles, the gables. It only reaches direct children of the roof. Only the gables have a `clip-path`, so raised children on a slope keep their elevation. The `::before` and `::after` of each gable draw its slanted borders.

`isometric-prism` lies on the floor and holds the prism's position, shadow and rotation. Take its variables from `getPrismVariables`, because the outline has to match the number of sides. With 3 sides, they look like this:

```html
<div
  class="isometric-prism"
  style="--isometric-prism-sides: 3; --isometric-prism-size: 6rem; --isometric-prism-top-size: 6rem; --isometric-prism-depth: 5rem; --isometric-prism-outline: 6.699% 75.000%, 50.000% 0.000%, 93.301% 75.000%"
>
  <div class="isometric-prism-wall" style="--isometric-prism-side: 1; background: #e4572e"></div>
  <div class="isometric-prism-wall" style="--isometric-prism-side: 2; background: #b23a17"></div>
  <div class="isometric-prism-top" style="background: #f08a6c"></div>
</div>
```

`--isometric-prism-size` is the diameter of the circle through the corners of the base, and `--isometric-prism-top-size` measures the top the same way. Give the sizes and the depth lengths, because percentages don't work there. If the top is smaller than the base, add `isometric-prism-tapered` to the prism. It cuts the walls to shape with a `clip-path`, which also makes everything inside them flat, and it only reaches direct children of the prism. Without it, the walls stay rectangles, and raised children keep their elevation.

The `::before` and `::after` of a tapered wall draw its slanted borders. The top and the bottom are always cut out with a `clip-path`, and a CSS border can't follow that. To give one of them a border, add a child with the class `isometric-prism-line` for every wall, and number them with `--isometric-prism-side` like the walls. The prism's shadow is cut out the same way, so its edge is sharp.

`isometric-position` lifts a shape by half of `--isometric-position-elevation`, so a ceiling on walls with a height of `6rem` needs an elevation of `12rem`.

## Types

The option types are `Border`, `Cell`, `Edge`, `Position`, `Rotation`, `Shadow`, `ShadowAnimation`, `SizeAsObject`, `SizeProps`, `SizeMultiplier`, `CubeSides`, `PyramidSides`, `RampSides`, `RampDirection`, `RoofSides`, `RoofDirection`, `Prism`, `PrismSides`, `PlaneOrientation`, `PlaneShape` and `Polygon`.

The wrappers build their props from three groups. `IsometricOptionals` has every option (planes and polygons), `IsometricOptionalsWithoutEdge` leaves out `edge` (cubes, pyramids, ramps, roofs and prisms), and `IsometricOptionalsWithoutBorderAndEdge` leaves out both (grids). Balls and cylinders use that last group without `rotation`. Orientation, shape and direction aren't in any of them, so plane, ramp and roof wrappers add those props themselves. Prism wrappers add the fields of `Prism`. `IsometricElements` and `CSSVariables` are also exported.

## Development

Run these in `packages/core`:

| Command | What it does |
| --- | --- |
| `pnpm build` | Builds `dist` with tsdown and compiles the stylesheets into `dist/isometric.css` |
| `pnpm dev` | The same build in watch mode |
| `pnpm test` | Runs the tests with Vitest |
| `pnpm typecheck` | Runs `tsc --noEmit` |

Each helper has its own unit tests. `tests/styles.test.ts` also checks that the CSS and the helpers agree: every variable a stylesheet reads has to be set by a helper or a component, or be listed in the test as set by users and have a default in the CSS, and every variable a helper sets has to be read by a stylesheet. Renaming a variable on one side fails that test until the other side matches. Two more tests there check that the ball and the cylinder's wall undo the angles that `container.css` sets.
