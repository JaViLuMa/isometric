import type { RampSides } from "../types/ramp-sides.types";

export const RAMP_SIDE_CLASSES = {
  "front-left": "isometric-ramp-front-left",
  "front-right": "isometric-ramp-front-right",
  bottom: "isometric-ramp-bottom",
  "back-left": "isometric-ramp-back-left",
  "back-right": "isometric-ramp-back-right",
} satisfies Record<RampSides, string>;
