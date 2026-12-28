import type { IsometricOptionalsWithoutBorderAndEdge } from "isometric-core";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricBallBaseProps extends Omit<
  IsometricOptionalsWithoutBorderAndEdge,
  "rotation"
> {
  size: number | string;
  color?: string;
}

export type IsometricBallProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricBallBaseProps>;
