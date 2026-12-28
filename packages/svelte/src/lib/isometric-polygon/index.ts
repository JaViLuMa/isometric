import IsometricPolygonBase from "./components/IsometricPolygon.svelte";
import type { PolymorphicComponent } from "../types/polymorphic.types.ts";
import type { IsometricPolygonBaseProps } from "./types/isometric-polygon.types.ts";

export const IsometricPolygon =
  IsometricPolygonBase as PolymorphicComponent<IsometricPolygonBaseProps>;

export type { IsometricPolygonProps } from "./types/isometric-polygon.types.ts";
