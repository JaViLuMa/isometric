import clsx from "clsx";
import { getCorrectValue } from "isometric-core";
import { forwardRef, useMemo } from "react";
import { useIsometricPosition } from "../../../hooks/use-isometric-position";
import { useIsometricShadow } from "../../../hooks/use-isometric-shadow";
import { useIsometricShadowAnimation } from "../../../hooks/use-isometric-shadow-animation";
import type {
  PolymorphicComponent,
  PolymorphicRef,
} from "../../../types/polymorphic";
import type {
  IsometricCylinderBaseProps,
  IsometricCylinderProps,
} from "../types/isometric-cylinder.types";

const IsometricCylinderImplementation = (
  props: IsometricCylinderProps,
  ref: PolymorphicRef<"div">,
) => {
  const {
    as,
    className,
    size,
    color = "#000",
    position,
    shadow,
    shadowAnimation,
    style,
    depth,
    children,
    ...rest
  } = props;

  const Component = as ?? "div";

  const positionVariables = useIsometricPosition(position);
  const shadowVariables = useIsometricShadow(shadow);
  const shadowAnimationVariables = useIsometricShadowAnimation(shadowAnimation);

  const styles = useMemo<Record<PropertyKey, string>>(
    () => ({
      ...(positionVariables && { ...positionVariables }),
      ...(shadowVariables && { ...shadowVariables }),
      ...(shadowAnimationVariables && { ...shadowAnimationVariables }),
      "--isometric-cylinder-size": getCorrectValue(size),
      "--isometric-cylinder-depth": getCorrectValue(depth),
      "--isometric-cylinder-color": color,
    }),
    [
      size,
      color,
      positionVariables,
      shadowVariables,
      shadowAnimationVariables,
      depth,
    ],
  );

  return (
    <Component
      className={clsx(
        "isometric-cylinder",
        positionVariables && "isometric-position",
        (shadowVariables || shadowAnimationVariables) && "isometric-shadow",
        shadowAnimationVariables && "isometric-shadow-animation",
        className,
      )}
      ref={ref}
      style={{ ...styles, ...style }}
      {...rest}
    >
      <div className="isometric-cylinder-cap">{children}</div>
    </Component>
  );
};

export const IsometricCylinder = forwardRef(
  IsometricCylinderImplementation,
) as PolymorphicComponent<"div", IsometricCylinderBaseProps>;
