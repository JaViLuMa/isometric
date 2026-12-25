import type {
  Border,
  IsometricOptionalsWithoutEdge,
  Prism,
  PrismSides,
} from "isometric-core";
import type { ElementType } from "react";
import type { PolymorphicProps } from "../../../types/polymorphic";

export interface IsometricPrismBaseProps
  extends IsometricOptionalsWithoutEdge,
    Prism {}

export interface IsometricPrismSideBaseProps {
  side: PrismSides;
  border?: Border;
}

export type IsometricPrismSideProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricPrismSideBaseProps>;

export type IsometricPrismProps<Root extends ElementType = "div"> =
  PolymorphicProps<Root, IsometricPrismBaseProps>;
