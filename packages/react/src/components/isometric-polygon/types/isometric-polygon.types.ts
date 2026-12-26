import type {
  IsometricOptionals,
  PlaneOrientation,
  Polygon,
} from "isometric-core";
import type { ElementType, ReactNode } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricPolygonBaseProps extends IsometricOptionals, Polygon {
  children?: ReactNode;
  color?: string;
  orientation?: PlaneOrientation;
}

export type IsometricPolygonProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricPolygonBaseProps>;
