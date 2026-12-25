import type {
  Border,
  IsometricOptionalsWithoutEdge,
  PyramidSides,
  SizeAsObject,
} from "isometric-core";
import type { ElementType } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricPyramidBaseProps
  extends IsometricOptionalsWithoutEdge {
  size: SizeAsObject;
  depth: number | string;
}

export interface IsometricPyramidSideBaseProps {
  side: PyramidSides;
  border?: Border;
}

export type IsometricPyramidSideProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricPyramidSideBaseProps>;

export type IsometricPyramidProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricPyramidBaseProps>;
