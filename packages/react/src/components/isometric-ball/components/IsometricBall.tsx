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
  IsometricBallBaseProps,
  IsometricBallProps,
} from "../types/isometric-ball.types";

const IsometricBallImplementation = (
  props: IsometricBallProps,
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
      "--isometric-ball-size": getCorrectValue(size),
      "--isometric-ball-color": color,
    }),
    [size, color, positionVariables, shadowVariables, shadowAnimationVariables],
  );

  return (
    <Component
      className={clsx(
        "isometric-ball",
        positionVariables && "isometric-position",
        (shadowVariables || shadowAnimationVariables) && "isometric-shadow",
        shadowAnimationVariables && "isometric-shadow-animation",
        className,
      )}
      ref={ref}
      style={{ ...styles, ...style }}
      {...rest}
    />
  );
};

export const IsometricBall = forwardRef(
  IsometricBallImplementation,
) as PolymorphicComponent<"div", IsometricBallBaseProps>;
