import type { RampSides } from "./ramp-sides.types";

export type RampDirection = Exclude<RampSides, "bottom">;
