import type { PyramidSides } from "../types/pyramid-sides.types";

export const PYRAMID_SIDE_CLASSES = {
  "front-left": "isometric-pyramid-front-left",
  "front-right": "isometric-pyramid-front-right",
  bottom: "isometric-pyramid-bottom",
  "back-left": "isometric-pyramid-back-left",
  "back-right": "isometric-pyramid-back-right",
} satisfies Record<PyramidSides, string>;
