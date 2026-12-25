import type {
  Border,
  IsometricOptionalsWithoutEdge,
  RampDirection,
  RampSides,
  SizeAsObject,
} from "isometric-core";
import type { ElementType } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricRampBaseProps extends IsometricOptionalsWithoutEdge {
  size: SizeAsObject;
  depth: number | string;
  direction?: RampDirection;
}

export interface IsometricRampSideBaseProps {
  side: RampSides;
  border?: Border;
}

export type IsometricRampSideProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricRampSideBaseProps>;

export type IsometricRampProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricRampBaseProps>;
