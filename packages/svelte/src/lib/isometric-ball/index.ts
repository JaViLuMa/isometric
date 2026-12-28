import IsometricBallBase from "./components/IsometricBall.svelte";
import type { PolymorphicComponent } from "../types/polymorphic.types.ts";
import type { IsometricBallBaseProps } from "./types/isometric-ball.types.ts";

export const IsometricBall =
  IsometricBallBase as PolymorphicComponent<IsometricBallBaseProps>;

export type { IsometricBallProps } from "./types/isometric-ball.types.ts";
