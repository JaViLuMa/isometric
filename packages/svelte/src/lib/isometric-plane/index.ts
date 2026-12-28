import IsometricPlaneBase from "./components/IsometricPlane.svelte";
import type { PolymorphicComponent } from "../types/polymorphic.types.ts";
import type { IsometricPlaneBaseProps } from "./types/isometric-plane.types.ts";

export const IsometricPlane =
  IsometricPlaneBase as PolymorphicComponent<IsometricPlaneBaseProps>;

export type { IsometricPlaneProps } from "./types/isometric-plane.types.ts";
