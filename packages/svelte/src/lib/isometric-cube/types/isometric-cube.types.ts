import type {
  CubeSides,
  IsometricOptionalsWithoutEdge,
  SizeProps,
} from "isometric-core";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricCubeBaseProps extends IsometricOptionalsWithoutEdge {
  size: SizeProps;
  depth: number | string;
}

export interface IsometricCubeSideBaseProps {
  side: CubeSides;
}

export type IsometricCubeProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricCubeBaseProps>;

export type IsometricCubeSideProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricCubeSideBaseProps>;
