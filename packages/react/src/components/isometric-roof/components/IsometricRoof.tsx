import clsx from "clsx";
import {
  getCorrectValue,
  ROOF_DIRECTION_CLASSES,
  ROOF_SIDE_CLASSES,
} from "isometric-core";
import { forwardRef, useMemo } from "react";
import { useIsometricBorder } from "../../../hooks/use-isometric-border";
import { useIsometricPosition } from "../../../hooks/use-isometric-position";
import { useIsometricRotation } from "../../../hooks/use-isometric-rotation";
import { useIsometricShadow } from "../../../hooks/use-isometric-shadow";
import { useIsometricShadowAnimation } from "../../../hooks/use-isometric-shadow-animation";
import { useIsometricSize } from "../../../hooks/use-isometric-size";
import type {
  PolymorphicComponent,
  PolymorphicRef,
} from "../../../types/polymorphic";
import type {
  IsometricRoofBaseProps,
  IsometricRoofProps,
  IsometricRoofSideBaseProps,
  IsometricRoofSideProps,
} from "../types/isometric-roof.types";

const IsometricRoofImplementation = (
  props: IsometricRoofProps,
  ref: PolymorphicRef<"div">,
) => {
  const {
    as,
    className,
    children,
    depth,
    size,
    border,
    position,
    shadow,
    shadowAnimation,
    rotation,
    style,
    direction = "front-left",
    ...rest
  } = props;

  const Component = as ?? "div";

  const sizeVariables = useIsometricSize(size, "roof");
  const borderVariables = useIsometricBorder(border, "-roof");
  const positionVariables = useIsometricPosition(position);
  const shadowVariables = useIsometricShadow(shadow);
  const shadowAnimationVariables = useIsometricShadowAnimation(shadowAnimation);
  const rotationVariables = useIsometricRotation(rotation);

  const styles = useMemo<Record<PropertyKey, string>>(
    () => ({
      ...sizeVariables,
      ...(borderVariables && { ...borderVariables }),
      ...(positionVariables && { ...positionVariables }),
      ...(shadowVariables && { ...shadowVariables }),
      ...(shadowAnimationVariables && { ...shadowAnimationVariables }),
      ...(rotationVariables && { ...rotationVariables }),
      "--isometric-roof-depth": getCorrectValue(depth),
    }),
    [
      depth,
      sizeVariables,
      borderVariables,
      positionVariables,
      shadowVariables,
      shadowAnimationVariables,
      rotationVariables,
    ],
  );

  return (
    <Component
      className={clsx(
        "isometric-roof",
        ROOF_DIRECTION_CLASSES[direction],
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
  );
};

const IsometricRoofSideImplementation = (
  props: IsometricRoofSideProps,
  ref: PolymorphicRef<"div">,
) => {
  const { as, className, children, side, border, style, ...rest } = props;

  const Component = as ?? "div";

  const borderVariables = useIsometricBorder(border, "-roof");

  return (
    <Component
      className={clsx(ROOF_SIDE_CLASSES[side], className)}
      ref={ref}
      style={{ ...borderVariables, ...style }}
      {...rest}
    >
      {children}
    </Component>
  );
};

const IsometricRoofSide = forwardRef(
  IsometricRoofSideImplementation,
) as PolymorphicComponent<"div", IsometricRoofSideBaseProps>;

const IsometricRoofBase = forwardRef(
  IsometricRoofImplementation,
) as PolymorphicComponent<"div", IsometricRoofBaseProps>;

export const IsometricRoof = Object.assign(IsometricRoofBase, {
  Side: IsometricRoofSide,
});
