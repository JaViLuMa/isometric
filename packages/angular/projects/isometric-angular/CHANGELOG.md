# isometric-angular

## 1.10.0

### Minor Changes

- 7c258b7: Add support for Angular 22

## 1.9.0

### Minor Changes

- 683ebb8: Add a new `camera` option to the root component. You can set camera tilt, turn and target of the view.

### Patch Changes

- Updated dependencies [683ebb8]
  - isometric-core@1.10.0

## 1.8.2

### Patch Changes

- f3a3d0e: "Prettify" README files
- Updated dependencies [f3a3d0e]
  - isometric-core@1.9.2

## 1.8.1

### Patch Changes

- Updated dependencies [a504888]
  - isometric-core@1.9.1

## 1.8.0

### Minor Changes

- e367654: Add new polygon shape

### Patch Changes

- Updated dependencies [e367654]
  - isometric-core@1.9.0

## 1.7.0

### Minor Changes

- dfc6cac: Add `getCellPosition` for placing shapes on a grid

### Patch Changes

- Updated dependencies [dfc6cac]
  - isometric-core@1.8.0

## 1.6.1

### Patch Changes

- e8d6768: Fix wrong values in README files

## 1.6.0

### Minor Changes

- 3321892: Add new roof shape

### Patch Changes

- Updated dependencies [3321892]
  - isometric-core@1.7.0

## 1.5.0

### Minor Changes

- 07e7e1d: Add new pyramid shape
- 7768147: Add new prism component
- cb035db: Add new ramp shape

### Patch Changes

- Updated dependencies [07e7e1d]
- Updated dependencies [7768147]
- Updated dependencies [cb035db]
  - isometric-core@1.6.0

## 1.4.0

### Minor Changes

- 727ecdc: Add new cylinder shape

### Patch Changes

- Updated dependencies [727ecdc]
  - isometric-core@1.5.0

## 1.3.0

### Minor Changes

- 3fa7c6a: Create new `ball` shape

### Patch Changes

- Updated dependencies [3fa7c6a]
  - isometric-core@1.4.0

## 1.2.2

### Patch Changes

- 5f4c172: Replace old documentation links with a new one
- Updated dependencies [5f4c172]
  - isometric-core@1.3.2

## 1.2.1

### Patch Changes

- Updated dependencies [32722bf]
  - isometric-core@1.3.1

## 1.2.0

### Minor Changes

- bb5c3eb: Implement plane shape feature
- f2b1871: Implement plane orientation feature

### Patch Changes

- Updated dependencies [bb5c3eb]
- Updated dependencies [f2b1871]
  - isometric-core@1.3.0

## 1.1.3

### Patch Changes

- Updated dependencies [1050454]
  - isometric-core@1.2.0

## 1.1.2

### Patch Changes

- 6d57b9b: Update README files
- Updated dependencies [6d57b9b]
  - isometric-core@1.1.1

## 1.1.1

### Patch Changes

- 9d7963d: Various fixes in Angular and core packages

  - set default value for lineweight to be 1px
  - fix cube sides borders by each having its own border rather than inheriting
  - fix strings not having the unit
  - remove unnecessary checks from utilities

- Updated dependencies [324df27]
- Updated dependencies [f517af1]
- Updated dependencies [9d7963d]
  - isometric-core@1.1.0

## 1.1.0

### Minor Changes

- Shared styles, types and helpers now come from the new `isometric-core` package, which is installed automatically.

  - Rotation now uses the `from` and `to` values you pass. The CSS read the wrong variable names, so they were ignored.
  - Rotation and shadow animation now default to a 1s duration. Before, leaving out `duration` gave 0s, so nothing animated.
