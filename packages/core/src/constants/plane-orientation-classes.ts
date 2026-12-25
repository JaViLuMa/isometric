import type { PlaneOrientation } from "../types/plane-orientation.types";

export const PLANE_ORIENTATION_CLASSES = {
  floor: undefined,
  "wall-left": "isometric-plane-wall-left",
  "wall-right": "isometric-plane-wall-right",
} satisfies Record<PlaneOrientation, string | undefined>;
