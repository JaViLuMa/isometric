import type { IsometricOptionals, SizeAsObject } from "isometric-core";
import type { ElementType, ReactNode } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricPlaneBaseProps extends IsometricOptionals {
  size: SizeAsObject;
  children?: ReactNode;
  color?: string;
}

export type IsometricPlaneProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricPlaneBaseProps>;
