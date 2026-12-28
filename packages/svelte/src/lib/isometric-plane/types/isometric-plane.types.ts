import type {
  IsometricOptionals,
  PlaneOrientation,
  PlaneShape,
  SizeAsObject,
} from "isometric-core";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricPlaneBaseProps extends IsometricOptionals {
  size: SizeAsObject;
  color?: string;
  orientation?: PlaneOrientation;
  shape?: PlaneShape;
}

export type IsometricPlaneProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricPlaneBaseProps>;
