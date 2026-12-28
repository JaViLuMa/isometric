import type {
  Border,
  IsometricOptionalsWithoutEdge,
  RoofDirection,
  RoofSides,
  SizeProps,
} from "isometric-core";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricRoofBaseProps extends IsometricOptionalsWithoutEdge {
  size: SizeProps;
  depth: number | string;
  direction?: RoofDirection;
}

export interface IsometricRoofSideBaseProps {
  side: RoofSides;
  border?: Border;
}

export type IsometricRoofProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricRoofBaseProps>;

export type IsometricRoofSideProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricRoofSideBaseProps>;
