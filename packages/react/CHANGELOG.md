# isometric-react

## 2.11.0

### Minor Changes

- 683ebb8: Add a new `camera` option to the root component. You can set camera tilt, turn and target of the view.

### Patch Changes

- Updated dependencies [683ebb8]
  - isometric-core@1.10.0

## 2.10.0

### Minor Changes

- 2044c03: Fix a bug where sides wouldn't get rendered if children were omitted

### Patch Changes

- f3a3d0e: "Prettify" README files
- Updated dependencies [f3a3d0e]
  - isometric-core@1.9.2

## 2.9.1

### Patch Changes

- Updated dependencies [a504888]
  - isometric-core@1.9.1

## 2.9.0

### Minor Changes

- e367654: Add new polygon shape

### Patch Changes

- Updated dependencies [e367654]
  - isometric-core@1.9.0

## 2.8.0

### Minor Changes

- dfc6cac: Add `getCellPosition` for placing shapes on a grid

### Patch Changes

- Updated dependencies [dfc6cac]
  - isometric-core@1.8.0

## 2.7.1

### Patch Changes

- e8d6768: Fix wrong values in README files

## 2.7.0

### Minor Changes

- 3321892: Add new roof shape

### Patch Changes

- Updated dependencies [3321892]
  - isometric-core@1.7.0

## 2.6.0

### Minor Changes

- 07e7e1d: Add new pyramid shape
- 7768147: Add new prism component
- cb035db: Add new ramp shape

### Patch Changes

- Updated dependencies [07e7e1d]
- Updated dependencies [7768147]
- Updated dependencies [cb035db]
  - isometric-core@1.6.0

## 2.5.0

### Minor Changes

- 727ecdc: Add new cylinder shape

### Patch Changes

- Updated dependencies [727ecdc]
  - isometric-core@1.5.0

## 2.4.0

### Minor Changes

- 3fa7c6a: Create new `ball` shape

### Patch Changes

- Updated dependencies [3fa7c6a]
  - isometric-core@1.4.0

## 2.3.2

### Patch Changes

- 5f4c172: Replace old documentation links with a new one
- Updated dependencies [5f4c172]
  - isometric-core@1.3.2

## 2.3.1

### Patch Changes

- Updated dependencies [32722bf]
  - isometric-core@1.3.1

## 2.3.0

### Minor Changes

- bb5c3eb: Implement plane shape feature
- f2b1871: Implement plane orientation feature

### Patch Changes

- Updated dependencies [bb5c3eb]
- Updated dependencies [f2b1871]
  - isometric-core@1.3.0

## 2.2.3

### Patch Changes

- Updated dependencies [1050454]
  - isometric-core@1.2.0

## 2.2.2

### Patch Changes

- 9afc085: Update README file

## 2.2.1

### Patch Changes

- 6d57b9b: Update README files
- Updated dependencies [6d57b9b]
  - isometric-core@1.1.1

## 2.2.0

### Minor Changes

- 324df27: Various fixes for React package

  - fix `style` prop from `rest` overriding isometric styles
  - add new default value for `lineweight` in both React and core packages (0% -> 1px)
  - make sure `0` as a number doesn't get treated as a false value in IsometricCube.Side component
  - add `sideEffects: ["**/*.css"]` in React's `package.json` file to not bundle unused components

### Patch Changes

- Updated dependencies [324df27]
- Updated dependencies [f517af1]
- Updated dependencies [9d7963d]
  - isometric-core@1.1.0

## 2.1.0

### Minor Changes

- Shared styles, types and helpers now come from the new `isometric-core` package, which is installed automatically.

  - Rotation now uses the `from` and `to` values you pass. The CSS read the wrong variable names, so they were ignored.
  - Rotation and shadow animation now default to a 1s duration. Before, leaving out `duration` gave 0s, so nothing animated.
