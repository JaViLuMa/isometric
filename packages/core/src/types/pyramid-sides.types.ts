import type { CubeSides } from "./cube-sides.types";

export type PyramidSides = Exclude<CubeSides, "top">;
