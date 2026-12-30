import type { Position } from "./position.types";

export interface Camera {
  tilt?: string | number;
  turn?: string | number;
  target?: Omit<Position, "elevation">;
}
