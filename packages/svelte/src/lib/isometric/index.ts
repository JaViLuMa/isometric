import IsometricBase from "./components/Isometric.svelte";
import type { PolymorphicComponent } from "../types/polymorphic.types.ts";
import type { IsometricBaseProps } from "./types/isometric.types.ts";

export const Isometric =
  IsometricBase as PolymorphicComponent<IsometricBaseProps>;

export type { IsometricProps } from "./types/isometric.types.ts";
