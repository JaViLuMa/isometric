import type { ClassValue } from "svelte/elements";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricBaseProps {
  isometricClass?: ClassValue;
}

export type IsometricProps<Tag extends ElementTag = "div"> = PolymorphicProps<
  Tag,
  IsometricBaseProps
>;
