/// <reference types="node" />

import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  CUBE_SIDE_CLASSES,
  getBorderVariables,
  getCameraVariables,
  getEdgeVariables,
  getPolygonVariables,
  getPositionVariables,
  getPrismVariables,
  getRotationVariables,
  getShadowAnimationVariables,
  getSizeVariables,
  PLANE_ORIENTATION_CLASSES,
  PLANE_SHAPE_CLASSES,
  PRISM_SIDE_CLASSES,
  PYRAMID_SIDE_CLASSES,
  RAMP_DIRECTION_CLASSES,
  RAMP_SIDE_CLASSES,
  ROOF_DIRECTION_CLASSES,
  ROOF_SIDE_CLASSES,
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
  polygon: getPolygonVariables({ sides: 6, size: 1 }),
  "polygon border": getBorderVariables({}, "-polygon"),
  "pyramid border": getBorderVariables({}, "-pyramid"),
  "pyramid size": getSizeVariables(1, "pyramid"),
  "ramp border": getBorderVariables({}, "-ramp"),
  "roof border": getBorderVariables({}, "-roof"),
  "roof size": getSizeVariables(1, "roof"),
  "ramp size": getSizeVariables(1, "ramp"),
  prism: getPrismVariables({ sides: 6, size: 1, depth: 1 }),
  "prism border": getBorderVariables({}, "-prism"),
  camera: getCameraVariables({}),
};

const SET_BY_COMPONENTS = [
  "--isometric-cube-depth",
  "--isometric-grid-color",
  "--isometric-grid-lineweight",
  "--isometric-grid-size",
  "--isometric-plane-color",
  "--isometric-ball-color",
  "--isometric-ball-size",
  "--isometric-cylinder-color",
  "--isometric-cylinder-depth",
  "--isometric-cylinder-size",
  "--isometric-pyramid-depth",
  "--isometric-ramp-depth",
  "--isometric-roof-depth",
  "--isometric-prism-side",
  "--isometric-polygon-side",
];

const SET_BY_STYLES = [
  "--isometric-polygon-angle",
  "--isometric-prism-angle",
  "--isometric-prism-wall-lean",
  "--isometric-prism-wall-length",
  "--isometric-prism-wall-top-width",
  "--isometric-prism-wall-width",
  "--isometric-roof-half-span",
  "--isometric-roof-slope-angle",
  "--isometric-roof-slope-length",
];

const SIDE_CLASSES = [
  CUBE_SIDE_CLASSES,
  PRISM_SIDE_CLASSES,
  PYRAMID_SIDE_CLASSES,
  RAMP_SIDE_CLASSES,
  ROOF_SIDE_CLASSES,
].flatMap((classes) => Object.values(classes));

// Ramps and roofs slope the side that their direction names.
const SLOPES = [
  ...Object.entries(RAMP_DIRECTION_CLASSES).map(
    ([side, className]) => `.${className} > .isometric-ramp-${side}`,
  ),
  ...Object.entries(ROOF_DIRECTION_CLASSES).map(
    ([side, className]) => `.${className} > .isometric-roof-${side}`,
  ),
];

const SET_BY_USERS = ["--isometric-plane-radius"];

const WALL_CLASSES = Object.values(PLANE_ORIENTATION_CLASSES).filter(
  (className) => className !== undefined,
);

const SHAPE_CLASSES = Object.values(PLANE_SHAPE_CLASSES).filter(
  (className) => className !== undefined,
);

const NOT_ALLOWED_IN_SHAPES = /\s(?:clip-path|overflow|rotate|transform):/;

const ROTATION_ANIMATION = /animation: isometric-rotation\b/g;
const ROTATION_WITHOUT_REDUCED_MOTION =
  /^@media \(prefers-reduced-motion: no-preference\) {\s+\.isometric-rotation {\s+animation: isometric-rotation\b/m;

const SHADOW_ANIMATION = /animation: isometric-shadow-animation\b/;
const SHADOW_ANIMATION_WITH_REDUCED_MOTION =
  /^@media \(prefers-reduced-motion: reduce\) {\s+\.isometric-shadow-animation::after {\s+animation-duration: 0s;\s+animation-delay: 0s;\s+animation-iteration-count: 1;/m;

const CAMERA_DEFAULTS = Object.entries(variables.camera ?? {});

const TILT = "var(--isometric-camera-tilt, 60deg)";
const TURN = "var(--isometric-camera-turn, 45deg)";

const stylesOnOneLine = styles.replace(/\s+/g, " ");

function getRule(selector: string) {
  const [, afterSelector = ""] = styles.split(`${selector} {`);
  const [rule = ""] = afterSelector.split("}");

  return rule;
}

describe("styles", () => {
  it("only use variables that are set", () => {
    const setVariables = new Set([
      ...SET_BY_COMPONENTS,
      ...SET_BY_STYLES,
      ...SET_BY_USERS,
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

  it.each(SET_BY_USERS)("have a default everywhere they use %s", (name) => {
    const uses = styles.split(`var(${name}`).slice(1);

    expect(uses).not.toHaveLength(0);
    expect(uses.filter((use) => !use.startsWith(","))).toEqual([]);
  });

  it.each(SIDE_CLASSES)("include .%s", (className) => {
    expect(styles).toContain(`.${className} {`);
  });

  it.each(SET_BY_STYLES)("set %s", (name) => {
    expect(styles).toContain(`${name}: `);
  });

  it.each(SLOPES)("include %s", (selector) => {
    expect(styles).toContain(selector);
  });

  it.each(WALL_CLASSES)("include .%s", (className) => {
    expect(styles).toContain(`.${className} {`);
  });

  // `.isometric-rotation` sets `transform` and `transform-origin` on the same
  // element, so walls have to use `rotate` and a selector with two classes.
  it.each(WALL_CLASSES)("keep .%s upright while it rotates", (className) => {
    const [, afterSelector = ""] = styles.split(
      `.isometric-plane.${className} {`,
    );
    const [rule] = afterSelector.split("}");

    expect(rule).toContain(" rotate:");
    expect(rule).toContain(" transform-origin:");
    expect(rule).not.toContain(" transform:");
  });

  it.each(SHAPE_CLASSES)("include .%s", (className) => {
    expect(styles).toContain(`.${className} {`);
  });

  // `clip-path` and `overflow` turn off `preserve-3d`, which breaks edges,
  // shadows and raised children. `rotate` and `transform` belong to walls and
  // `.isometric-rotation`.
  it.each(SHAPE_CLASSES)("shape .%s with only its radius", (className) => {
    const rule = getRule(`.${className}`);

    expect(rule).toContain(" border-radius:");
    expect(rule).not.toMatch(NOT_ALLOWED_IN_SHAPES);
  });

  it.each([".isometric-edge::before", ".isometric-shadow::after"])(
    "give %s the shape of its plane",
    (selector) => {
      expect(getRule(selector)).toContain(" border-radius: inherit;");
    },
  );

  it("only rotate without reduced motion", () => {
    expect(styles.match(ROTATION_ANIMATION)).toHaveLength(1);
    expect(styles).toMatch(ROTATION_WITHOUT_REDUCED_MOTION);
  });

  it("skip to the end of the shadow animation with reduced motion", () => {
    const animationIndex = styles.search(SHADOW_ANIMATION);
    const reducedMotionIndex = styles.search(
      SHADOW_ANIMATION_WITH_REDUCED_MOTION,
    );

    expect(animationIndex).toBeGreaterThan(-1);
    expect(reducedMotionIndex).toBeGreaterThan(animationIndex);
  });

  it("give the ball a round shadow", () => {
    expect(getRule(".isometric-ball")).toContain(" border-radius: 50%;");
  });
});

describe("camera styles", () => {
  it.each(CAMERA_DEFAULTS)("always give %s its default", (name, value) => {
    const uses = styles.split(`var(${name}`).slice(1);

    expect(uses).not.toHaveLength(0);
    expect(uses.filter((use) => !use.startsWith(`, ${value})`))).toEqual([]);
  });

  // An initial value can't be in rem, so only the number has to match.
  it.each(CAMERA_DEFAULTS)("register %s with its default", (name, value) => {
    const rule = getRule(`@property ${name}`);
    const [, initialValue = ""] = rule.split(" initial-value: ");

    expect(rule).toContain(" inherits: true;");
    expect(parseFloat(initialValue)).toBe(parseFloat(value));
  });

  it("turn the scene around the target", () => {
    expect(stylesOnOneLine).toContain(
      `transform: rotateX(${TILT}) rotateZ(${TURN}) translateX(`,
    );
  });

  // The ball undoes the scene's rotation, so both have to use the same angles.
  it("turn the ball to the viewer", () => {
    expect(stylesOnOneLine).toContain(
      `rotateZ(calc(-1 * ${TURN})) rotateX(calc(-1 * ${TILT}));`,
    );
  });

  it("turn the cylinder's bottom cap and wall to the viewer", () => {
    expect(stylesOnOneLine).toContain(
      `translateZ(0.5px) rotateZ(calc(-1 * ${TURN}));`,
    );
    expect(stylesOnOneLine).toContain(
      `rotateZ(calc(-1 * ${TURN})) rotateX(-90deg);`,
    );
  });
});

describe("polygon styles", () => {
  // The selector needs both classes
  it("cut out the face and not the polygon itself", () => {
    const rule = getRule(".isometric-plane.isometric-polygon");

    expect(rule).toContain(" background: none;");
    expect(rule).not.toMatch(NOT_ALLOWED_IN_SHAPES);
    expect(getRule(".isometric-polygon-face")).toContain(" clip-path:");
  });

  it.each([
    ".isometric-edge.isometric-polygon::before",
    ".isometric-shadow.isometric-polygon::after",
  ])("cut out %s", (selector) => {
    expect(getRule(selector)).toContain(" clip-path:");
  });
});
