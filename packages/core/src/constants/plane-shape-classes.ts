import type { PlaneShape } from "../types/plane-shape.types";

export const PLANE_SHAPE_CLASSES = {
  rect: undefined,
  circle: "isometric-plane-circle",
  rounded: "isometric-plane-rounded",
} satisfies Record<PlaneShape, string | undefined>;
