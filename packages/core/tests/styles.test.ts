/// <reference types="node" />

import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  CUBE_SIDE_CLASSES,
  getBorderVariables,
  getEdgeVariables,
  getPositionVariables,
  getRotationVariables,
  getShadowAnimationVariables,
  getSizeVariables,
} from "../src/index";

const STYLES_FOLDER = new URL("../src/styles/", import.meta.url);

const styles = readdirSync(STYLES_FOLDER)
  .map((file) => readFileSync(new URL(file, STYLES_FOLDER), "utf8"))
  .join("\n");

const usedVariables = new Set(styles.match(/--[\w-]+/g));

const variables = {
  border: getBorderVariables({}),
  "cube border": getBorderVariables({}, "-cube"),
  edge: getEdgeVariables({}),
  position: getPositionVariables({}),
  rotation: getRotationVariables({ from: 0, to: 360 }),
  "shadow animation": getShadowAnimationVariables({
    from: 0,
    to: 1,
    spacingX: 0,
    spacingY: 0,
  }),
  "cube size": getSizeVariables(1, "cube"),
  "grid size": getSizeVariables(1, "grid"),
  "plane size": getSizeVariables(1, "plane"),
};

const SET_BY_COMPONENTS = [
  "--isometric-cube-depth",
  "--isometric-grid-color",
  "--isometric-grid-lineweight",
  "--isometric-grid-size",
  "--isometric-plane-color",
];

describe("styles", () => {
  it("only use variables that are set", () => {
    const setVariables = new Set([
      ...SET_BY_COMPONENTS,
      ...Object.values(variables).flatMap((values) =>
        Object.keys(values ?? {}),
      ),
    ]);

    const unsetVariables = [...usedVariables].filter(
      (name) => !setVariables.has(name),
    );

    expect(unsetVariables).toEqual([]);
  });

  it.each(Object.entries(variables))("use every %s variable", (_, values) => {
    const unusedVariables = Object.keys(values ?? {}).filter(
      (name) => !usedVariables.has(name),
    );

    expect(unusedVariables).toEqual([]);
  });

  it.each(Object.values(CUBE_SIDE_CLASSES))("include .%s", (className) => {
    expect(styles).toContain(`.${className} {`);
  });
});
