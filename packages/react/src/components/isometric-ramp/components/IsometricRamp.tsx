import clsx from "clsx";
import {
  getCorrectValue,
  RAMP_DIRECTION_CLASSES,
  RAMP_SIDE_CLASSES,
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
  IsometricRampBaseProps,
  IsometricRampProps,
  IsometricRampSideBaseProps,
  IsometricRampSideProps,
} from "../types/isometric-ramp.types";

const IsometricRampImplementation = (
  props: IsometricRampProps,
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

  const sizeVariables = useIsometricSize(size, "ramp");
  const borderVariables = useIsometricBorder(border, "-ramp");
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
      "--isometric-ramp-depth": getCorrectValue(depth),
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
        "isometric-ramp",
        RAMP_DIRECTION_CLASSES[direction],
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

const IsometricRampSideImplementation = (
  props: IsometricRampSideProps,
  ref: PolymorphicRef<"div">,
) => {
  const { as, className, children, side, border, style, ...rest } = props;

  const Component = as ?? "div";

  const borderVariables = useIsometricBorder(border, "-ramp");

  return (
    <Component
      className={clsx(RAMP_SIDE_CLASSES[side], className)}
      ref={ref}
      style={{ ...borderVariables, ...style }}
      {...rest}
    >
      {children}
    </Component>
  );
};

const IsometricRampSide = forwardRef(
  IsometricRampSideImplementation,
) as PolymorphicComponent<"div", IsometricRampSideBaseProps>;

const IsometricRampBase = forwardRef(
  IsometricRampImplementation,
) as PolymorphicComponent<"div", IsometricRampBaseProps>;

export const IsometricRamp = Object.assign(IsometricRampBase, {
  Side: IsometricRampSide,
});
