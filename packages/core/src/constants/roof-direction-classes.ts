import type { RoofDirection } from "../types/roof-direction.types";

export const ROOF_DIRECTION_CLASSES = {
  "front-left": "isometric-roof-facing-front-left",
  "front-right": "isometric-roof-facing-front-right",
} satisfies Record<RoofDirection, string>;
