import { defineConfig } from "tsdown";

export default defineConfig({
  platform: "neutral",
  format: "esm",
  dts: true,
  minify: true,
  copy: "./node_modules/isometric-core/dist/isometric.css",
  entry: {
    isometric: "./src/components/isometric/components/Isometric.tsx",
    "isometric-plane":
      "./src/components/isometric-plane/components/IsometricPlane.tsx",
    "isometric-cube":
      "./src/components/isometric-cube/components/IsometricCube.tsx",
    "isometric-grid":
      "./src/components/isometric-grid/components/IsometricGrid.tsx",
    "isometric-ball":
      "./src/components/isometric-ball/components/IsometricBall.tsx",
    "isometric-cylinder":
      "./src/components/isometric-cylinder/components/IsometricCylinder.tsx",
    "isometric-pyramid":
      "./src/components/isometric-pyramid/components/IsometricPyramid.tsx",
    "isometric-ramp":
      "./src/components/isometric-ramp/components/IsometricRamp.tsx",
    "isometric-prism":
      "./src/components/isometric-prism/components/IsometricPrism.tsx",
    // --- Its own file, so that the build keeps "use client" directive ---
    "isometric-prism-lines":
      "./src/components/isometric-prism/components/IsometricPrismLines.tsx",
    // ---
    "isometric-roof":
      "./src/components/isometric-roof/components/IsometricRoof.tsx",
    "isometric-polygon":
      "./src/components/isometric-polygon/components/IsometricPolygon.tsx",
    "isometric-cell": "./src/utils/isometric-cell.ts",
  },
});
