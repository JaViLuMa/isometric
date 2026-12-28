import IsometricRampBase from "./components/IsometricRamp.svelte";
import IsometricRampSide from "./components/IsometricRampSide.svelte";
import type { PolymorphicComponent } from "../types/polymorphic.types.ts";
import type {
  IsometricRampBaseProps,
  IsometricRampSideBaseProps,
} from "./types/isometric-ramp.types.ts";

export const IsometricRamp = Object.assign(
  IsometricRampBase as PolymorphicComponent<IsometricRampBaseProps>,
  {
    Side: IsometricRampSide as PolymorphicComponent<IsometricRampSideBaseProps>,
  },
);

export type {
  IsometricRampProps,
  IsometricRampSideProps,
} from "./types/isometric-ramp.types.ts";
