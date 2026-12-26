import type { CubeSides } from "./cube-sides.types";

export type RoofSides = Exclude<CubeSides, "top">;
