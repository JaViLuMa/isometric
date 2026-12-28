import IsometricCubeBase from "./components/IsometricCube.svelte";
import IsometricCubeSide from "./components/IsometricCubeSide.svelte";
import type { PolymorphicComponent } from "../types/polymorphic.types.ts";
import type {
  IsometricCubeBaseProps,
  IsometricCubeSideBaseProps,
} from "./types/isometric-cube.types.ts";

export const IsometricCube = Object.assign(
  IsometricCubeBase as PolymorphicComponent<IsometricCubeBaseProps>,
  {
    Side: IsometricCubeSide as PolymorphicComponent<IsometricCubeSideBaseProps>,
  },
);

export type {
  IsometricCubeProps,
  IsometricCubeSideProps,
} from "./types/isometric-cube.types.ts";
