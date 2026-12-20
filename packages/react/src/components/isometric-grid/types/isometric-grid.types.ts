import type {
  IsometricOptionalsWithoutBorderAndEdge,
  SizeMultiplier,
} from "isometric-core";
import type { ElementType } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricGridBaseProps
  extends IsometricOptionalsWithoutBorderAndEdge {
  size: number | string;
  sizeMultiplier?: SizeMultiplier;
  color?: string;
  lineweight?: number | string;
}

export type IsometricGridProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricGridBaseProps>;
