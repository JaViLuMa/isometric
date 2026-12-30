# isometric-angular

Angular components for building isometric scenes with CSS 3D transforms. It's a TypeScript rewrite of [IsometricSass](https://github.com/MorganCaron/IsometricSass) that uses CSS variables in place of Sass mixins.

Documentation: <https://isometric-docs.vercel.app/?framework=angular>

## Install

```sh
npm install isometric-angular
```

`@angular/core` and `@angular/common` are peer dependencies. You need Angular 21 (21.2 or newer) or Angular 22.

## Usage

The components are standalone and use attribute selectors, so you add them to your own elements. Their styles come with them, so there is no stylesheet to import.

```ts
import { Component } from "@angular/core";
import { Isometric } from "isometric-angular";
import {
  IsometricCube,
  IsometricCubeSide,
} from "isometric-angular/isometric-cube";
import { IsometricPlane } from "isometric-angular/isometric-plane";

@Component({
  selector: "app-scene",
  imports: [Isometric, IsometricPlane, IsometricCube, IsometricCubeSide],
  template: `
    <div isometric-root style="position: relative; width: 400px; height: 400px">
      <div
        isometric-plane
        color="#d9d9d9"
        [size]="{ width: 12, height: 12 }"
      ></div>
      <div
        isometric-cube
        [depth]="3"
        [position]="{ top: 4, left: 4 }"
        [shadow]="{ distance: 1, spacingX: 0.5, spacingY: 0.5 }"
        [size]="{ width: 3, height: 3 }"
      >
        <div isometricCubeSide="top" style="background: #f4b860">top</div>
        <div isometricCubeSide="front-left" style="background: #c9893a">
          left
        </div>
        <div isometricCubeSide="front-right" style="background: #a8702b">
          right
        </div>
      </div>
    </div>
  `,
})
export class Scene {}
```

The `isometric-root` element is the container, and the component renders an inner element inside it that holds the projection. The inner element is centered with absolute positioning, so give the container a size and `position: relative`. To add classes to the inner element, use the `isometricClass` input.

The root component also loads the shared utility styles (position, shadow, rotation, border and edge), so keep every shape inside an `isometric-root` element.

## Components

| Selector               | Class                  | Import from                            | Required inputs                                                |
| ---------------------- | ---------------------- | -------------------------------------- | -------------------------------------------------------------- |
| `isometric-root`       | `Isometric`            | `isometric-angular`                    | none                                                           |
| `isometric-plane`      | `IsometricPlane`       | `isometric-angular/isometric-plane`    | `size`                                                         |
| `isometric-polygon`    | `IsometricPolygon`     | `isometric-angular/isometric-polygon`  | `sides`, `size`                                                |
| `isometric-cube`       | `IsometricCube`        | `isometric-angular/isometric-cube`     | `size`, `depth`                                                |
| `isometricCubeSide`    | `IsometricCubeSide`    | `isometric-angular/isometric-cube`     | the side name, given as the attribute value                    |
| `isometric-grid`       | `IsometricGrid`        | `isometric-angular/isometric-grid`     | `size`                                                         |
| `isometric-ball`       | `IsometricBall`        | `isometric-angular/isometric-ball`     | `size`                                                         |
| `isometric-cylinder`   | `IsometricCylinder`    | `isometric-angular/isometric-cylinder` | `size`, `depth`                                                |
| `isometric-pyramid`    | `IsometricPyramid`     | `isometric-angular/isometric-pyramid`  | `size`, `depth`                                                |
| `isometricPyramidSide` | `IsometricPyramidSide` | `isometric-angular/isometric-pyramid`  | the side name, given as the attribute value                    |
| `isometric-ramp`       | `IsometricRamp`        | `isometric-angular/isometric-ramp`     | `size`, `depth`                                                |
| `isometricRampSide`    | `IsometricRampSide`    | `isometric-angular/isometric-ramp`     | the side name, given as the attribute value                    |
| `isometric-roof`       | `IsometricRoof`        | `isometric-angular/isometric-roof`     | `size`, `depth`                                                |
| `isometricRoofSide`    | `IsometricRoofSide`    | `isometric-angular/isometric-roof`     | the side name, given as the attribute value                    |
| `isometric-prism`      | `IsometricPrism`       | `isometric-angular/isometric-prism`    | `sides`, `size`, `depth`                                       |
| `isometricPrismSide`   | `IsometricPrismSide`   | `isometric-angular/isometric-prism`    | a wall number, `top` or `bottom`, given as the attribute value |

`isometricCubeSide` is a directive that turns an element inside a cube into one of its sides: `top`, `front-left`, `front-right`, `bottom`, `back-left` or `back-right`. Sides have no background of their own, so style them yourself, and leave out the ones you don't need.

On planes, cubes, pyramids, ramps and roofs, `size` is `{ width, height }` or a single value for both, so `[size]="3"` is the same as `[size]="{ width: 3, height: 3 }"`. A shape's `depth` is always a single value.

Percentages don't work for the `size`, `depth` or `topSize` of a ball, cylinder, pyramid, ramp, roof or prism, or for the `size` of a plane or polygon that stands up as a wall. Use lengths there.

`isometric-polygon` draws a flat polygon with equal sides, such as a hexagon. `sides` is how many it has, a whole number of 3 or more. `size` is the diameter of the circle through its corners. A prism is measured the same way, so a polygon fits on a prism with the same `sides` and `size`. This is a grid of hexagons:

```ts
import { Component } from "@angular/core";
import { getCellPosition, Isometric } from "isometric-angular";
import { IsometricPolygon } from "isometric-angular/isometric-polygon";

const SIZE = 4;

const HEXAGONS = [
  { column: 0, row: 0 },
  { column: 0, row: 1 },
  { column: 1, row: 0 },
  { column: 1, row: 1 },
];

@Component({
  selector: "app-hexagons",
  imports: [Isometric, IsometricPolygon],
  template: `
    <div isometric-root style="position: relative; width: 400px; height: 400px">
      @for (hexagon of hexagons; track hexagon.id) {
        <div
          isometric-polygon
          color="#4c8dff"
          [border]="{ size: 1, color: '#fff' }"
          [position]="hexagon.position"
          [sides]="6"
          [size]="size"
        ></div>
      }
    </div>
  `,
})
export class Hexagons {
  protected readonly size = SIZE;
  protected readonly hexagons = HEXAGONS.map(({ column, row }) => ({
    id: `${column}-${row}`,
    position: getCellPosition(
      { x: column * 0.75, y: (row + (column % 2) / 2) * 0.866 },
      SIZE,
    ),
  }));
}
```

Columns are 0.75 times the `size` apart and rows 0.866 times, and every second column starts half a row lower. Only the visible shape reacts to clicks, not the empty corners around it.

What you put inside is laid out in the square around the polygon, and nothing is cut off at its sides. For an outline, use the `border` input, because a CSS `border` would draw that square. A polygon's shadow has a sharp edge.

`isometric-grid` draws a grid of square cells. `size` is the length of one cell, `sizeMultiplier` (`{ width, height }`) is the number of cells in each direction (1 by default), and `lineweight` is the line thickness (`1px` by default). A plain number for `lineweight` is a percentage of a cell.

`isometric-ball` draws a ball that rests on the floor. `size` is its diameter, and the highlight and the darker side are mixed from its `color`.

`isometric-cylinder` draws an upright cylinder that rests on the floor. `size` is its diameter and `depth` is its height, and the lighter top and the darker sides are mixed from its `color`. What you put inside it goes on the top cap, positioned from the top left corner of the square around it:

```html
<div
  isometric-cylinder
  color="#e4572e"
  [depth]="5"
  [position]="{ top: 4, left: 4 }"
  [size]="4"
>
  <div
    isometric-ball
    color="#2e86de"
    [position]="{ top: 1, left: 1 }"
    [size]="2"
  ></div>
</div>
```

`isometric-pyramid` draws a pyramid that rests on the floor. `size` is its base and `depth` is its height. `isometricPyramidSide` turns an element inside it into one of its sides. The names are the same as a cube's, without `top`, and the sides have no background of their own either. This pyramid is the roof of a house:

```html
<div isometric-cube [depth]="4" [position]="{ top: 4, left: 4 }" [size]="6">
  <div isometricCubeSide="front-left" style="background: #f4e1c1"></div>
  <div isometricCubeSide="front-right" style="background: #d9bf94"></div>
</div>
<div
  isometric-pyramid
  [depth]="5"
  [position]="{ top: 4, left: 4, elevation: 8 }"
  [size]="6"
>
  <div isometricPyramidSide="front-left" style="background: #e4572e"></div>
  <div isometricPyramidSide="front-right" style="background: #b23a17"></div>
</div>
```

A pyramid's slopes are triangles, and whatever you put outside the triangle is cut off. Content starts in the top left corner, which is outside it, so move it down with `display: grid` and `place-items: end center`. Shapes inside a slope are drawn flat on it, so their `elevation` does nothing. When a pyramid's `depth` is less than about 0.4 times its size, you can see its back sides too, so add them.

`isometric-ramp` draws a ramp that rests on the floor. `size` is its base and `depth` is the height of its tall end. `direction` is the way the slope faces, so it points at the low end. `isometricRampSide` turns an element inside the ramp into one of its sides. This ramp leads up to a cube:

```html
<div
  isometric-cube
  [depth]="3"
  [position]="{ top: 2, left: 4 }"
  [size]="{ width: 5, height: 4 }"
>
  <div isometricCubeSide="top" style="background: #fbd899"></div>
  <div isometricCubeSide="front-right" style="background: #a8702b"></div>
</div>
<div
  isometric-ramp
  direction="front-left"
  [depth]="3"
  [position]="{ top: 6, left: 4 }"
  [size]="5"
>
  <div isometricRampSide="front-left" style="background: #f4b860"></div>
  <div isometricRampSide="front-right" style="background: #a8702b"></div>
</div>
```

A ramp has the same sides as a pyramid. Their names don't change with the direction, but their shapes do: the side that `direction` names is the slope, the opposite one is the tall wall, and the other two are triangles. Put them directly inside the ramp, because an extra element around a side breaks its shape.

The triangles have the same limits as a pyramid's slopes. The slope of a ramp is a rectangle, so nothing is cut off there, and cubes and planes can stand on it and tilt with it. When a ramp faces `back-left` or `back-right`, you can only see its slope if `depth` is less than about 0.8 times the ramp's length.

`isometric-roof` draws a gable roof: two slopes that meet in a ridge, with a triangle at each end. `size` is its base and `depth` is the height of the ridge. `isometricRoofSide` turns an element inside the roof into one of its sides. This roof is on a house:

```html
<div
  isometric-cube
  [depth]="4"
  [position]="{ top: 4, left: 4 }"
  [size]="{ width: 7, height: 6 }"
>
  <div isometricCubeSide="front-left" style="background: #f4e1c1"></div>
  <div isometricCubeSide="front-right" style="background: #d9bf94"></div>
</div>
<div
  isometric-roof
  direction="front-left"
  [depth]="3"
  [position]="{ top: 4, left: 4, elevation: 7.9 }"
  [size]="{ width: 7, height: 6 }"
>
  <div isometricRoofSide="front-left" style="background: #e4572e"></div>
  <div isometricRoofSide="front-right" style="background: #d9bf94"></div>
</div>
```

The cube is 4 high, so the roof belongs at an `elevation` of 8. At 7.9 it sits 0.05rem lower, which hides the thin line that browsers can draw between a gable and a wall of the same color.

A roof has the same sides as a ramp. `direction` is the way a slope faces, `front-left` (default) or `front-right`. The side it names and the one opposite are the slopes, and the other two are the gables. Put them directly inside the roof, because an extra element around a side breaks its shape.

The gables have the same limits as a pyramid's slopes. The slopes are rectangles like a ramp's, so nothing is cut off there, and cubes and planes can stand on them. When `depth` is less than about 0.4 times the base, measured across the ridge, you can see the back slope too, so add it.

Placed on the floor, a roof makes a tent. To see inside it, leave out the gable in front and add the bottom and the back sides:

```html
<div
  isometric-roof
  [depth]="4.5"
  [position]="{ top: 4, left: 4 }"
  [size]="{ width: 7, height: 6 }"
>
  <div isometricRoofSide="bottom" style="background: #5b6b7a"></div>
  <div isometricRoofSide="back-left" style="background: #b87716"></div>
  <div isometricRoofSide="back-right" style="background: #9c5f12"></div>
  <div isometricRoofSide="front-left" style="background: #f7b538"></div>
</div>
```

`isometric-prism` draws an upright prism that rests on the floor. `sides` is how many walls it has, a whole number of 3 or more. `size` is the diameter of the circle through the corners of its base, and `depth` is its height. `topSize` measures the top the same way and is equal to `size` by default. A smaller value narrows the prism towards the top, and 0 closes it to a point. Don't make `topSize` larger than `size`. `isometricPrismSide` turns an element inside the prism into one of its sides. This tower is two prisms:

```html
<div
  isometric-prism
  [depth]="5"
  [position]="{ top: 4, left: 4 }"
  [sides]="6"
  [size]="6"
>
  <div [isometricPrismSide]="1" style="background: #f4e1c1"></div>
  <div [isometricPrismSide]="2" style="background: #e6cfa8"></div>
  <div [isometricPrismSide]="3" style="background: #d9bf94"></div>
</div>
<div
  isometric-prism
  [depth]="6"
  [position]="{ top: 4, left: 4, elevation: 10 }"
  [sides]="6"
  [size]="6"
  [topSize]="0"
>
  <div [isometricPrismSide]="1" style="background: #e4572e"></div>
  <div [isometricPrismSide]="2" style="background: #cb4a23"></div>
  <div [isometricPrismSide]="3" style="background: #b23a17"></div>
</div>
```

A side is the number of a wall, `top` or `bottom`. Wall 1 faces front-left, and the numbers continue to the right around the prism. The sides have no background of their own. `sides` and wall numbers have to be numbers, so write them with brackets, as in `[isometricPrismSide]="1"`. The names don't need them: `isometricPrismSide="top"`. The compiler can't check a wall's number against `sides`, so wall 7 of a prism with 6 walls ends up on wall 1.

Whatever you put outside the outline of the top or the bottom is cut off, and shapes inside them are drawn flat, so their `elevation` does nothing. To stand something on a prism, put it directly inside the prism with an `elevation` of twice the prism's `depth`.

Without a `topSize`, the walls are rectangles, and shapes inside them can be raised. With a `topSize`, the walls have the same limits as a pyramid's slopes, and they have to be directly inside the prism. The lower and wider such a prism is, the more of its back walls you can see, so add those too. A prism's shadow has the outline of its base and a sharp edge.

The optional inputs:

| Input             | Shape                                                                                | Plane | Polygon | Cube | Grid | Ball | Cylinder | Pyramid | Ramp | Roof | Prism |
| ----------------- | ------------------------------------------------------------------------------------ | ----- | ------- | ---- | ---- | ---- | -------- | ------- | ---- | ---- | ----- |
| `position`        | `{ top?, left?, elevation? }`                                                        | yes   | yes     | yes  | yes  | yes  | yes      | yes     | yes  | yes  | yes   |
| `shadow`          | `{ distance, spacingX, spacingY }`                                                   | yes   | yes     | yes  | yes  | yes  | yes      | yes     | yes  | yes  | yes   |
| `shadowAnimation` | `{ from, to, spacingX, spacingY, delay?, duration?, options? }`                      | yes   | yes     | yes  | yes  | yes  | yes      | yes     | yes  | yes  | yes   |
| `rotation`        | `{ from, to, delay?, duration? }`                                                    | yes   | yes     | yes  | yes  | no   | no       | yes     | yes  | yes  | yes   |
| `border`          | `{ size?, style?, color? }`                                                          | yes   | yes     | yes  | no   | no   | no       | yes     | yes  | yes  | yes   |
| `edge`            | `{ depth?, color? }`                                                                 | yes   | yes     | no   | no   | no   | no       | no      | no   | no   | no    |
| `color`           | CSS color, `#000` by default                                                         | yes   | yes     | no   | yes  | yes  | yes      | no      | no   | no   | no    |
| `orientation`     | `floor` (default), `wall-left` or `wall-right`                                       | yes   | yes     | no   | no   | no   | no       | no      | no   | no   | no    |
| `shape`           | `rect` (default), `circle` or `rounded`                                              | yes   | no      | no   | no   | no   | no       | no      | no   | no   | no    |
| `direction`       | `front-left` (default), `front-right`, and on ramps also `back-left` or `back-right` | no    | no      | no   | no   | no   | no       | no      | yes  | yes  | no    |
| `topSize`         | a single value, the same as `size` by default                                        | no    | no      | no   | no   | no   | no       | no      | no   | no   | yes   |

`orientation` stands a plane or a polygon up as a wall. The wall starts at the plane's `top` and `left` and rises by its `height`. On screen, `wall-left` runs down to the left and `wall-right` runs down to the right, so two walls at the same position make the back corner of a room:

```html
<div isometric-plane color="#d9d9d9" [size]="{ width: 12, height: 12 }"></div>
<div
  isometric-plane
  color="#9ec5fe"
  orientation="wall-left"
  [size]="{ width: 12, height: 6 }"
></div>
<div
  isometric-plane
  color="#ffc9a3"
  orientation="wall-right"
  [size]="{ width: 12, height: 6 }"
></div>
```

Shapes inside a wall are placed on its surface, and their `elevation` moves them out from it. A wall's shadow and edge go behind it, not onto the floor.

`elevation` lifts a shape by half its value, so a ceiling on walls with a `height` of 6 needs an `elevation` of 12.

When shapes stand on a grid, `getCellPosition` works out each `position` for you:

```ts
import { Component } from "@angular/core";
import { getCellPosition, Isometric } from "isometric-angular";
import { IsometricCylinder } from "isometric-angular/isometric-cylinder";

const TILE = 4;

const CELLS = [
  { id: "left", x: 0, y: 1 },
  { id: "right", x: 1, y: 0 },
  { id: "right-upper", x: 1, y: 0, z: 1 },
];

@Component({
  selector: "app-columns",
  imports: [Isometric, IsometricCylinder],
  template: `
    <div isometric-root style="position: relative; width: 400px; height: 400px">
      @for (column of columns; track column.id) {
        <div
          isometric-cylinder
          color="#e4572e"
          [depth]="tile"
          [position]="column.position"
          [size]="tile"
        ></div>
      }
    </div>
  `,
})
export class Columns {
  protected readonly tile = TILE;
  protected readonly columns = CELLS.map(({ id, ...cell }) => ({
    id,
    position: getCellPosition(cell, TILE),
  }));
}
```

`x` counts tiles along `left`, `y` counts tiles along `top`, and `z` counts levels up from the floor (0 by default). The second argument is the length of a tile, and a level is as high as a tile is long. Fractions and negative numbers work too. The tile can also be a CSS length such as `"40px"`, but not a percentage.

Call `getCellPosition` in the class like this, or in a `computed()` if the cells are a signal. A call in the template makes a new object on every change detection.

To center a shape that is smaller than its tile, add `(tile - size) / 2 / tile` to `x` and `y`: `0.25` for a size of 2 on a tile of 4. If your levels aren't as high as a tile, use fractions for `z`: a second level on shapes 3 high is `z: 0.75`.

`shape` changes a plane's outline, and its border, edge and shadow follow it. `circle` fills the plane's `size`, so a `width` and `height` that differ make an ellipse. `rounded` gives all four corners the same radius, `1rem` by default. Set the `--isometric-plane-radius` CSS variable to change it:

```html
<div isometric-plane color="#9ec5fe" shape="circle" [size]="6"></div>
<div
  isometric-plane
  color="#ffc9a3"
  shape="rounded"
  style="--isometric-plane-radius: 2rem"
  [size]="6"
></div>
```

The variable is inherited, so setting it on a parent changes every rounded plane inside. `shape` works together with `orientation`. It doesn't cut off what you put inside the plane, so content can stick out past the corners.

To lift a ball and keep its shadow on the floor:

```html
<div isometric-plane color="#d9d9d9" [size]="{ width: 12, height: 12 }"></div>
<div
  isometric-ball
  color="#e4572e"
  [position]="{ top: 4, left: 4, elevation: 6 }"
  [shadow]="{ distance: 3, spacingX: 0, spacingY: 0 }"
  [size]="4"
></div>
```

The `elevation` of 6 lifts this ball 3rem, so a shadow `distance` of 3 puts its shadow on the floor. For a ball that rests on the floor, use a `distance` of 0. Cylinders work the same way.

Balls and cylinders have no `rotation`, because a ball is a flat circle and a cylinder's wall a flat rectangle, and both have to face the viewer. Walls, slopes and rotating shapes turn everything inside them, which makes a ball look squashed and pulls a cylinder's wall out of line with its caps. Put balls and cylinders directly in `isometric-root`, on a flat plane or polygon that doesn't rotate, or on top of a cylinder or a prism.

On cubes, pyramids, ramps, roofs and prisms, `border` only applies to the sides, so other elements inside don't get one. A border needs a `size` and an edge needs a `depth` to show up. The default `color` is `#000` for borders and `#fff` for edges. Edges and the borders of sides are drawn 20% darker than the color you give.

`isometricPyramidSide`, `isometricRampSide`, `isometricRoofSide` and `isometricPrismSide` also take a `border`, which replaces the shape's border on that side:

```html
<div
  isometricPyramidSide="front-right"
  [border]="{ size: 3, style: 'dashed', color: '#2e86de' }"
></div>
```

Fields you leave out get their defaults, not the shape's values, so always give a `size`. A `size` of 0 removes the border from that side. A CSS `border` doesn't follow slanted edges or the outline of a prism's top and bottom, so use the input instead. Slanted edges are drawn with the side's `::before` and `::after`, so don't style these yourself. The top and the bottom of a prism draw their border with one extra element per wall, after your content.

`spacingX` and `spacingY` shift the shadow by a multiple of its distance, so a `distance` of 2 with a `spacingX` of 0.5 moves it 1rem.

`rotation` repeats forever. `shadowAnimation` plays once unless you change that with `options`, a string added to the CSS `animation` shorthand, such as `"infinite alternate"`. Both take 1 second and start without a delay by default.

Plain numbers get a default unit: rem for sizes, positions and shadow distances, px for border size and edge depth, degrees for rotation and camera angles, seconds for delays and durations, and percent for grid line weight. Strings that only contain a number get the same unit, so `size="2"` and `[size]="2"` do the same thing. Other strings are used as written, so `"40px"` or `"2em"` work too.

The option types (`Border`, `Camera`, `Edge`, `Position`, `Rotation`, `Shadow`, `ShadowAnimation`, `SizeAsObject`, `SizeProps`, `SizeMultiplier`, `Cell`) are exported from `isometric-angular`, `CubeSides` from `isometric-angular/isometric-cube`, `PyramidSides` from `isometric-angular/isometric-pyramid`, `RampSides` and `RampDirection` from `isometric-angular/isometric-ramp`, `RoofSides` and `RoofDirection` from `isometric-angular/isometric-roof`, `PrismSides` from `isometric-angular/isometric-prism`, and `PlaneOrientation` and `PlaneShape` from `isometric-angular/isometric-plane`.

## Camera

The `camera` input of `isometric-root` sets the angle you see the scene from:

```html
<div
  isometric-root
  style="position: relative; width: 400px; height: 400px"
  [camera]="{ tilt: 50, turn: 135, target: { top: 6, left: 6 } }"
>
  <div isometric-plane color="#d9d9d9" [size]="{ width: 12, height: 12 }"></div>
</div>
```

Every field is optional. `tilt` is 60 by default: at 0 you look straight down at the floor, at 90 you look at the scene from the side, and above 90 you see the floor from below. `turn` is 45 by default, and a higher number turns the scene clockwise.

`target` is the point on the floor that sits in the middle of the container, and the scene turns around it. Its `top` and `left` are measured like those of a `position`, but percentages don't work there. Both are 0 by default, which is the back corner of a plane without a `position`. The plane above is 12 by 12, so its center is at 6 and 6.

Sides keep their names when the scene turns. At a `turn` of 45 you see `front-left` and `front-right`, at 135 `front-right` and `back-right`, at 225 `back-right` and `back-left`, and at 315 `back-left` and `front-left`. Add every side that comes into view, or the shape looks hollow. Anything else this README says about which sides you can see assumes the default camera.

The back sides of a cube are made to be seen from inside it, so their content is mirrored when you look from outside. To make it readable, put it in an element with `scale: -1 1`.

To move the camera smoothly, add a transition for its CSS variables:

```css
@media (prefers-reduced-motion: no-preference) {
  .scene {
    transition:
      --isometric-camera-tilt 1s,
      --isometric-camera-turn 1s;
  }
}
```

Put the class on the `isometric-root` element:

```html
<div isometric-root class="scene" [camera]="{ turn: turn() }"></div>
```

To move the target smoothly too, add `--isometric-camera-target-top` and `--isometric-camera-target-left`. Count past 360 to keep turning the same way: from 315 to 405 is a quarter turn, but from 315 to 45 the scene goes back the long way.
