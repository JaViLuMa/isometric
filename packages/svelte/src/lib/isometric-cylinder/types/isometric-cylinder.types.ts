import type { IsometricOptionalsWithoutBorderAndEdge } from "isometric-core";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricCylinderBaseProps extends Omit<
  IsometricOptionalsWithoutBorderAndEdge,
  "rotation"
> {
  size: number | string;
  depth: number | string;
  color?: string;
}

export type IsometricCylinderProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricCylinderBaseProps>;
