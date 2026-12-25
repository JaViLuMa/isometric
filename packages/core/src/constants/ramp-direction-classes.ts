import type { RampDirection } from "../types/ramp-direction.types";

export const RAMP_DIRECTION_CLASSES = {
  "front-left": "isometric-ramp-facing-front-left",
  "front-right": "isometric-ramp-facing-front-right",
  "back-left": "isometric-ramp-facing-back-left",
  "back-right": "isometric-ramp-facing-back-right",
} satisfies Record<RampDirection, string>;
