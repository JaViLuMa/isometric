import type { IsometricOptionalsWithoutBorderAndEdge } from "isometric-core";
import type { ElementType } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricBallBaseProps
  extends Omit<IsometricOptionalsWithoutBorderAndEdge, "rotation"> {
  size: number | string;
  color?: string;
}

export type IsometricBallProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricBallBaseProps>;
