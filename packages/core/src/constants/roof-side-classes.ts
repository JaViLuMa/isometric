import type { RoofSides } from "../types/roof-sides.types";

export const ROOF_SIDE_CLASSES = {
  "front-left": "isometric-roof-front-left",
  "front-right": "isometric-roof-front-right",
  bottom: "isometric-roof-bottom",
  "back-left": "isometric-roof-back-left",
  "back-right": "isometric-roof-back-right",
} satisfies Record<RoofSides, string>;
