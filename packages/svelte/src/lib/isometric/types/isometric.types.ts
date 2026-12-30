import type { ClassValue } from "svelte/elements";
import type { Camera } from "isometric-core";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricBaseProps {
  isometricClass?: ClassValue;
  camera?: Camera;
}

export type IsometricProps<Tag extends ElementTag = "div"> = PolymorphicProps<
  Tag,
  IsometricBaseProps
>;
