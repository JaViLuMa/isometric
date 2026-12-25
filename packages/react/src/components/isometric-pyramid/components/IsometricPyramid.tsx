import clsx from "clsx";
import { getCorrectValue, PYRAMID_SIDE_CLASSES } from "isometric-core";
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
  IsometricPyramidBaseProps,
  IsometricPyramidProps,
  IsometricPyramidSideBaseProps,
  IsometricPyramidSideProps,
} from "../types/isometric-pyramid.types";

const IsometricPyramidImplementation = (
  props: IsometricPyramidProps,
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
    ...rest
  } = props;

  const Component = as ?? "div";

  const sizeVariables = useIsometricSize(size, "pyramid");
  const borderVariables = useIsometricBorder(border, "-pyramid");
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
      "--isometric-pyramid-depth": getCorrectValue(depth),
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
        "isometric-pyramid",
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

const IsometricPyramidSideImplementation = (
  props: IsometricPyramidSideProps,
  ref: PolymorphicRef<"div">,
) => {
  const { as, className, children, side, border, style, ...rest } = props;

  const Component = as ?? "div";

  const borderVariables = useIsometricBorder(border, "-pyramid");

  return (
    <Component
      className={clsx(PYRAMID_SIDE_CLASSES[side], className)}
      ref={ref}
      style={{ ...borderVariables, ...style }}
      {...rest}
    >
      {children}
    </Component>
  );
};

const IsometricPyramidSide = forwardRef(
  IsometricPyramidSideImplementation,
) as PolymorphicComponent<"div", IsometricPyramidSideBaseProps>;

const IsometricPyramidBase = forwardRef(
  IsometricPyramidImplementation,
) as PolymorphicComponent<"div", IsometricPyramidBaseProps>;

export const IsometricPyramid = Object.assign(IsometricPyramidBase, {
  Side: IsometricPyramidSide,
});
