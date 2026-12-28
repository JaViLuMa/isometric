import type {
  Border,
  IsometricOptionalsWithoutEdge,
  PyramidSides,
  SizeProps,
} from "isometric-core";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricPyramidBaseProps extends IsometricOptionalsWithoutEdge {
  size: SizeProps;
  depth: number | string;
}

export interface IsometricPyramidSideBaseProps {
  side: PyramidSides;
  border?: Border;
}

export type IsometricPyramidProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricPyramidBaseProps>;

export type IsometricPyramidSideProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricPyramidSideBaseProps>;
