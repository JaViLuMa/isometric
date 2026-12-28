import type {
  Border,
  IsometricOptionalsWithoutEdge,
  RampDirection,
  RampSides,
  SizeProps,
} from "isometric-core";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricRampBaseProps extends IsometricOptionalsWithoutEdge {
  size: SizeProps;
  depth: number | string;
  direction?: RampDirection;
}

export interface IsometricRampSideBaseProps {
  side: RampSides;
  border?: Border;
}

export type IsometricRampProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricRampBaseProps>;

export type IsometricRampSideProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricRampSideBaseProps>;
