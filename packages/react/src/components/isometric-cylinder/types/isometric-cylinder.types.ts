import type { IsometricOptionalsWithoutBorderAndEdge } from "isometric-core";
import type { ElementType, ReactNode } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricCylinderBaseProps
  extends Omit<IsometricOptionalsWithoutBorderAndEdge, "rotation"> {
  size: number | string;
  color?: string;
  depth: number | string;
  children?: ReactNode;
}

export type IsometricCylinderProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricCylinderBaseProps>;
