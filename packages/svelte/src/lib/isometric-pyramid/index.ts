import IsometricPyramidBase from "./components/IsometricPyramid.svelte";
import IsometricPyramidSide from "./components/IsometricPyramidSide.svelte";
import type { PolymorphicComponent } from "../types/polymorphic.types.ts";
import type {
  IsometricPyramidBaseProps,
  IsometricPyramidSideBaseProps,
} from "./types/isometric-pyramid.types.ts";

export const IsometricPyramid = Object.assign(
  IsometricPyramidBase as PolymorphicComponent<IsometricPyramidBaseProps>,
  {
    Side: IsometricPyramidSide as PolymorphicComponent<IsometricPyramidSideBaseProps>,
  },
);

export type {
  IsometricPyramidProps,
  IsometricPyramidSideProps,
} from "./types/isometric-pyramid.types.ts";
