import IsometricGridBase from "./components/IsometricGrid.svelte";
import type { PolymorphicComponent } from "../types/polymorphic.types.ts";
import type { IsometricGridBaseProps } from "./types/isometric-grid.types.ts";

export const IsometricGrid =
  IsometricGridBase as PolymorphicComponent<IsometricGridBaseProps>;

export type { IsometricGridProps } from "./types/isometric-grid.types.ts";
