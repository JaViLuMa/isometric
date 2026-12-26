import type {
  Border,
  IsometricOptionalsWithoutEdge,
  RoofDirection,
  RoofSides,
  SizeAsObject,
} from "isometric-core";
import type { ElementType } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricRoofBaseProps extends IsometricOptionalsWithoutEdge {
  size: SizeAsObject;
  depth: number | string;
  direction?: RoofDirection;
}

export interface IsometricRoofSideBaseProps {
  side: RoofSides;
  border?: Border;
}

export type IsometricRoofSideProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricRoofSideBaseProps>;

export type IsometricRoofProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricRoofBaseProps>;
