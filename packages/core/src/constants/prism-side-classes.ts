import type { PrismSides } from "../types/prism-sides.types";

export const PRISM_SIDE_CLASSES = {
  wall: "isometric-prism-wall",
  top: "isometric-prism-top",
  bottom: "isometric-prism-bottom",
} satisfies Record<Exclude<PrismSides, number> | "wall", string>;
