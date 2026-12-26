import type { RoofSides } from "./roof-sides.types";

export type RoofDirection = Extract<RoofSides, "front-left" | "front-right">;
