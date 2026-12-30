import type { Camera } from "isometric-core";
import type { ElementType } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricBaseProps {
  camera?: Camera;
}

export type IsometricProps<Root extends ElementType = "div"> = PolymorphicProps<
  Root,
  IsometricBaseProps
>;
