# isometric-core

## 1.10.0

### Minor Changes

- 683ebb8: Add a new `camera` option to the root component. You can set camera tilt, turn and target of the view.

## 1.9.2

### Patch Changes

- f3a3d0e: "Prettify" README files

## 1.9.1

### Patch Changes

- a504888: Implement Svelte version of the isometric components and update README file in core

## 1.9.0

### Minor Changes

- e367654: Add new polygon shape

## 1.8.0

### Minor Changes

- dfc6cac: Add `getCellPosition` for placing shapes on a grid

## 1.7.0

### Minor Changes

- 3321892: Add new roof shape

## 1.6.0

### Minor Changes

- 07e7e1d: Add new pyramid shape
- 7768147: Add new prism component
- cb035db: Add new ramp shape

## 1.5.0

### Minor Changes

- 727ecdc: Add new cylinder shape

## 1.4.0

### Minor Changes

- 3fa7c6a: Create new `ball` shape

## 1.3.2

### Patch Changes

- 5f4c172: Replace old documentation links with a new one

## 1.3.1

### Patch Changes

- 32722bf: Fix repeating shadow animations stopping at a different distance in Firefox with reduced motion

## 1.3.0

### Minor Changes

- bb5c3eb: Implement plane shape feature
- f2b1871: Implement plane orientation feature

## 1.2.0

### Minor Changes

- 1050454: Add prefers-reduced-motion rules to animations

## 1.1.1

### Patch Changes

- 6d57b9b: Update README files

## 1.1.0

### Minor Changes

- f517af1: Change CSS behaviour for shadows
- 9d7963d: Various fixes in Angular and core packages

  - set default value for lineweight to be 1px
  - fix cube sides borders by each having its own border rather than inheriting
  - fix strings not having the unit
  - remove unnecessary checks from utilities

### Patch Changes

- 324df27: Various fixes for React package

  - fix `style` prop from `rest` overriding isometric styles
  - add new default value for `lineweight` in both React and core packages (0% -> 1px)
  - make sure `0` as a number doesn't get treated as a false value in IsometricCube.Side component
  - add `sideEffects: ["**/*.css"]` in React's `package.json` file to not bundle unused components
