import IsometricCylinderBase from "./components/IsometricCylinder.svelte";
import type { PolymorphicComponent } from "../types/polymorphic.types.ts";
import type { IsometricCylinderBaseProps } from "./types/isometric-cylinder.types.ts";

export const IsometricCylinder =
  IsometricCylinderBase as PolymorphicComponent<IsometricCylinderBaseProps>;

export type { IsometricCylinderProps } from "./types/isometric-cylinder.types.ts";
