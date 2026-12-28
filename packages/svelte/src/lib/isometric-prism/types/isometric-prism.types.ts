import type {
  Border,
  IsometricOptionalsWithoutEdge,
  Prism,
  PrismSides,
} from "isometric-core";
import type {
  ElementTag,
  PolymorphicProps,
} from "../../types/polymorphic.types.ts";

export interface IsometricPrismBaseProps
  extends IsometricOptionalsWithoutEdge, Prism {}

export interface IsometricPrismSideBaseProps {
  side: PrismSides;
  border?: Border;
}

export type IsometricPrismProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricPrismBaseProps>;

export type IsometricPrismSideProps<Tag extends ElementTag = "div"> =
  PolymorphicProps<Tag, IsometricPrismSideBaseProps>;
