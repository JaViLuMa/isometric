import type {
  IsometricOptionals,
  PlaneOrientation,
  Polygon,
} from "isometric-core";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricPolygonBaseProps extends IsometricOptionals, Polygon {
  color?: string;
  orientation?: PlaneOrientation;
}

export type IsometricPolygonProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricPolygonBaseProps>;
