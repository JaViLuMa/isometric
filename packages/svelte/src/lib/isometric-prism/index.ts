import IsometricPrismBase from "./components/IsometricPrism.svelte";
import IsometricPrismSide from "./components/IsometricPrismSide.svelte";
import type { PolymorphicComponent } from "../types/polymorphic.types.ts";
import type {
  IsometricPrismBaseProps,
  IsometricPrismSideBaseProps,
} from "./types/isometric-prism.types.ts";

export const IsometricPrism = Object.assign(
  IsometricPrismBase as PolymorphicComponent<IsometricPrismBaseProps>,
  {
    Side: IsometricPrismSide as PolymorphicComponent<IsometricPrismSideBaseProps>,
  },
);

export type {
  IsometricPrismProps,
  IsometricPrismSideProps,
} from "./types/isometric-prism.types.ts";
