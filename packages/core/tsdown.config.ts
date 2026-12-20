/// <reference types="node" />

import { readFile, writeFile } from "node:fs/promises";
import { defineConfig } from "tsdown";

const STYLES = ["container", "cube", "grid", "plane", "utilities"];

export default defineConfig({
  entry: "./src/index.ts",
  platform: "neutral",
  format: "esm",
  dts: true,
  minify: true,
  copy: "./src/styles",
  hooks: {
    "build:done": async () => {
      const files = await Promise.all(
        STYLES.map((name) => readFile(`./src/styles/${name}.css`, "utf8")),
      );

      await writeFile("./dist/isometric.css", files.join("\n"));
    },
  },
});
