import type {
  CubeSides,
  IsometricOptionalsWithoutEdge,
  SizeAsObject,
} from "isometric-core";
import type { ElementType } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricCubeBaseProps extends IsometricOptionalsWithoutEdge {
  size: SizeAsObject;
  depth: number | string;
}

export interface IsometricCubeSideBaseProps {
  side: CubeSides;
}

export type IsometricCubeSideProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricCubeSideBaseProps>;

export type IsometricCubeProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricCubeBaseProps>;
