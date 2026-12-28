import IsometricRoofBase from "./components/IsometricRoof.svelte";
import IsometricRoofSide from "./components/IsometricRoofSide.svelte";
import type { PolymorphicComponent } from "../types/polymorphic.types.ts";
import type {
  IsometricRoofBaseProps,
  IsometricRoofSideBaseProps,
} from "./types/isometric-roof.types.ts";

export const IsometricRoof = Object.assign(
  IsometricRoofBase as PolymorphicComponent<IsometricRoofBaseProps>,
  {
    Side: IsometricRoofSide as PolymorphicComponent<IsometricRoofSideBaseProps>,
  },
);

export type {
  IsometricRoofProps,
  IsometricRoofSideProps,
} from "./types/isometric-roof.types.ts";
