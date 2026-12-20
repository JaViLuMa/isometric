import { defineConfig } from "tsdown";

export default defineConfig({
  platform: "neutral",
  format: "esm",
  dts: true,
  minify: true,
  external: ["react", "react-dom"],
  copy: "./node_modules/isometric-core/dist/isometric.css",
  entry: {
    isometric: "./src/components/isometric/components/Isometric.tsx",
    "isometric-plane":
      "./src/components/isometric-plane/components/IsometricPlane.tsx",
    "isometric-cube":
      "./src/components/isometric-cube/components/IsometricCube.tsx",
    "isometric-grid":
      "./src/components/isometric-grid/components/IsometricGrid.tsx",
  },
});
