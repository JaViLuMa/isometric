import clsx from "clsx";
import { getPrismVariables, PRISM_SIDE_CLASSES } from "isometric-core";
import { forwardRef, useContext, useMemo } from "react";
import { useIsometricBorder } from "../../../hooks/use-isometric-border";
import { useIsometricPosition } from "../../../hooks/use-isometric-position";
import { useIsometricRotation } from "../../../hooks/use-isometric-rotation";
import { useIsometricShadow } from "../../../hooks/use-isometric-shadow";
import { useIsometricShadowAnimation } from "../../../hooks/use-isometric-shadow-animation";
import { IsometricPrismContext } from "../context/isometric-prism-context";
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

const getSideStyle = (side: number) =>
  ({ "--isometric-prism-side": side.toString() }) as CSSProperties;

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
    <IsometricPrismContext value={sides}>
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
    </IsometricPrismContext>
  );
};

const IsometricPrismSideImplementation = (
  props: IsometricPrismSideProps,
  ref: PolymorphicRef<"div">,
) => {
  const { as, className, children, side, border, style, ...rest } = props;

  const Component = as ?? "div";

  const sides = useContext(IsometricPrismContext);
  const borderVariables = useIsometricBorder(border, "-prism");

  if (typeof side === "number") {
    return (
      <Component
        className={clsx(PRISM_SIDE_CLASSES.wall, className)}
        ref={ref}
        style={{ ...getSideStyle(side), ...borderVariables, ...style }}
        {...rest}
      >
        {children}
      </Component>
    );
  }

  // The top and the bottom draw their border with one line per wall.
  const lines = Array.from({ length: sides }, (_, index) => index + 1);

  return (
    <Component
      className={clsx(PRISM_SIDE_CLASSES[side], className)}
      ref={ref}
      style={{ ...borderVariables, ...style }}
      {...rest}
    >
      {children}
      {lines.map((line) => (
        <div
          className="isometric-prism-line"
          key={line}
          style={getSideStyle(line)}
        />
      ))}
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
