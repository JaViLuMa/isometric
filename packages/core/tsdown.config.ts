/// <reference types="node" />

import { readFile, writeFile } from "node:fs/promises";
import { compileString } from "sass";
import { defineConfig } from "tsdown";

const STYLES = [
  "ball",
  "container",
  "cube",
  "cylinder",
  "grid",
  "plane",
  "polygon",
  "prism",
  "pyramid",
  "ramp",
  "roof",
  "utilities",
];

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

      const { css } = compileString(files.join("\n"), { style: "compressed" });

      await writeFile("./dist/isometric.css", css);
    },
  },
});
