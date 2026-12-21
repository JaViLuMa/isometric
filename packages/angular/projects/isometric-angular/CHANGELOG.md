# isometric-angular

## 1.1.0

### Minor Changes

- Shared styles, types and helpers now come from the new `isometric-core` package, which is installed automatically.

  - Rotation now uses the `from` and `to` values you pass. The CSS read the wrong variable names, so they were ignored.
  - Rotation and shadow animation now default to a 1s duration. Before, leaving out `duration` gave 0s, so nothing animated.
