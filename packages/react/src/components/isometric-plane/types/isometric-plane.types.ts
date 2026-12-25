import type {
  IsometricOptionals,
  PlaneOrientation,
  SizeAsObject,
} from "isometric-core";
import type { ElementType, ReactNode } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricPlaneBaseProps extends IsometricOptionals {
  size: SizeAsObject;
  children?: ReactNode;
  color?: string;
  orientation?: PlaneOrientation;
}

export type IsometricPlaneProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricPlaneBaseProps>;
