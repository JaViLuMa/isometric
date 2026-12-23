---
isometric-react: minor
isometric-core: patch
---

Various fixes for React package

- fix `style` prop from `rest` overriding isometric styles
- add new default value for `lineweight` in both React and core packages (0% -> 1px)
- make sure `0` as a number doesn't get treated as a false value in IsometricCube.Side component
- add `sideEffects: ["**/*.css"]` in React's `package.json` file to not bundle unused components
