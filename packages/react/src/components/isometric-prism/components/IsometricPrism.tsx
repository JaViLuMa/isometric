import clsx from "clsx";
import { getPrismVariables, PRISM_SIDE_CLASSES } from "isometric-core";
import { forwardRef, useMemo } from "react";
import { useIsometricBorder } from "../../../hooks/use-isometric-border";
import { useIsometricPosition } from "../../../hooks/use-isometric-position";
import { useIsometricRotation } from "../../../hooks/use-isometric-rotation";
import { useIsometricShadow } from "../../../hooks/use-isometric-shadow";
import { useIsometricShadowAnimation } from "../../../hooks/use-isometric-shadow-animation";
import {
  IsometricPrismLines,
  IsometricPrismProvider,
} from "./IsometricPrismLines";
import type { CSSProperties } from "react";
import type {
  PolymorphicComponent,
  PolymorphicRef,
} from "../../../types/polymorphic";
import type {
  IsometricPrismBaseProps,
  IsometricPrismProps,
  IsometricPrismSideBaseProps,
  IsometricPrismSideProps,
} from "../types/isometric-prism.types";

const IsometricPrismImplementation = (
  props: IsometricPrismProps,
  ref: PolymorphicRef<"div">,
) => {
  const {
    as,
    className,
    children,
    sides,
    size,
    depth,
    topSize,
    border,
    position,
    shadow,
    shadowAnimation,
    rotation,
    style,
    ...rest
  } = props;

  const Component = as ?? "div";

  const borderVariables = useIsometricBorder(border, "-prism");
  const positionVariables = useIsometricPosition(position);
  const shadowVariables = useIsometricShadow(shadow);
  const shadowAnimationVariables = useIsometricShadowAnimation(shadowAnimation);
  const rotationVariables = useIsometricRotation(rotation);

  const styles = useMemo<Record<PropertyKey, string>>(
    () => ({
      ...getPrismVariables({ sides, size, depth, topSize }),
      ...(borderVariables && { ...borderVariables }),
      ...(positionVariables && { ...positionVariables }),
      ...(shadowVariables && { ...shadowVariables }),
      ...(shadowAnimationVariables && { ...shadowAnimationVariables }),
      ...(rotationVariables && { ...rotationVariables }),
    }),
    [
      sides,
      size,
      depth,
      topSize,
      borderVariables,
      positionVariables,
      shadowVariables,
      shadowAnimationVariables,
      rotationVariables,
    ],
  );

  return (
    <IsometricPrismProvider sides={sides}>
      <Component
        className={clsx(
          "isometric-prism",
          topSize !== undefined && "isometric-prism-tapered",
          positionVariables && "isometric-position",
          (shadowVariables || shadowAnimationVariables) && "isometric-shadow",
          shadowAnimationVariables && "isometric-shadow-animation",
          rotationVariables && "isometric-rotation",
          className,
        )}
        ref={ref}
        style={{ ...styles, ...style }}
        {...rest}
      >
        {children}
      </Component>
    </IsometricPrismProvider>
  );
};

const IsometricPrismSideImplementation = (
  props: IsometricPrismSideProps,
  ref: PolymorphicRef<"div">,
) => {
  const { as, className, children, side, border, style, ...rest } = props;

  const Component = as ?? "div";

  const borderVariables = useIsometricBorder(border, "-prism");

  const isWall = typeof side === "number";

  const styles = {
    ...(isWall && { "--isometric-prism-side": side.toString() }),
    ...borderVariables,
    ...style,
  } as CSSProperties;

  return (
    <Component
      className={clsx(PRISM_SIDE_CLASSES[isWall ? "wall" : side], className)}
      ref={ref}
      style={styles}
      {...rest}
    >
      {children}
      {!isWall && <IsometricPrismLines />}
    </Component>
  );
};

const IsometricPrismSide = forwardRef(
  IsometricPrismSideImplementation,
) as PolymorphicComponent<"div", IsometricPrismSideBaseProps>;

const IsometricPrismBase = forwardRef(
  IsometricPrismImplementation,
) as PolymorphicComponent<"div", IsometricPrismBaseProps>;

export const IsometricPrism = Object.assign(IsometricPrismBase, {
  Side: IsometricPrismSide,
});
