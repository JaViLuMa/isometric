import type { CubeSides } from "./cube-sides.types";

export type RampSides = Exclude<CubeSides, "top">;
