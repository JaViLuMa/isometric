import type {
  IsometricOptionalsWithoutBorderAndEdge,
  SizeMultiplier,
} from "isometric-core";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricGridBaseProps extends IsometricOptionalsWithoutBorderAndEdge {
  size: number | string;
  sizeMultiplier?: SizeMultiplier;
  color?: string;
  lineweight?: number | string;
}

export type IsometricGridProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricGridBaseProps>;
