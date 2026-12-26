import clsx from "clsx";
import { getPolygonVariables, PLANE_ORIENTATION_CLASSES } from "isometric-core";
import { forwardRef, useMemo } from "react";
import { useIsometricBorder } from "../../../hooks/use-isometric-border";
import { useIsometricEdge } from "../../../hooks/use-isometric-edge";
import { useIsometricPosition } from "../../../hooks/use-isometric-position";
import { useIsometricRotation } from "../../../hooks/use-isometric-rotation";
import { useIsometricShadow } from "../../../hooks/use-isometric-shadow";
import { useIsometricShadowAnimation } from "../../../hooks/use-isometric-shadow-animation";
import type { CSSProperties } from "react";
import type {
  PolymorphicComponent,
  PolymorphicRef,
} from "../../../types/polymorphic";
import type {
  IsometricPolygonBaseProps,
  IsometricPolygonProps,
} from "../types/isometric-polygon.types";

/** The visible part of the polygon, with one line per side if it has a border. */
const IsometricPolygonFace = (props: { lines: number }) => {
  const lines = Array.from({ length: props.lines }, (_, index) => index + 1);

  return (
    <div className="isometric-polygon-face">
      {lines.map((line) => (
        <div
          className="isometric-polygon-line"
          key={line}
          style={
            { "--isometric-polygon-side": line.toString() } as CSSProperties
          }
        />
      ))}
    </div>
  );
};

const IsometricPolygonImplementation = (
  props: IsometricPolygonProps,
  ref: PolymorphicRef<"div">,
) => {
  const {
    as,
    className,
    children,
    sides,
    size,
    color = "#000",
    orientation = "floor",
    position,
    border,
    edge,
    shadow,
    shadowAnimation,
    rotation,
    style,
    ...rest
  } = props;

  const Component = as ?? "div";

  const borderVariables = useIsometricBorder(border, "-polygon");
  const positionVariables = useIsometricPosition(position);
  const edgeVariables = useIsometricEdge(edge);
  const shadowVariables = useIsometricShadow(shadow);
  const shadowAnimationVariables = useIsometricShadowAnimation(shadowAnimation);
  const rotationVariables = useIsometricRotation(rotation);

  const styles = useMemo<Record<PropertyKey, string>>(
    () => ({
      ...getPolygonVariables({ sides, size }),
      ...borderVariables,
      ...positionVariables,
      ...edgeVariables,
      ...shadowVariables,
      ...shadowAnimationVariables,
      ...rotationVariables,
      "--isometric-plane-color": color,
    }),
    [
      sides,
      size,
      color,
      borderVariables,
      positionVariables,
      edgeVariables,
      shadowVariables,
      shadowAnimationVariables,
      rotationVariables,
    ],
  );

  return (
    <Component
      className={clsx(
        "isometric-plane isometric-polygon",
        positionVariables && "isometric-position",
        edgeVariables && "isometric-edge",
        (shadowVariables || shadowAnimationVariables) && "isometric-shadow",
        shadowAnimationVariables && "isometric-shadow-animation",
        rotationVariables && "isometric-rotation",
        PLANE_ORIENTATION_CLASSES[orientation],
        className,
      )}
      ref={ref}
      style={{ ...styles, ...style }}
      {...rest}
    >
      <IsometricPolygonFace lines={border ? sides : 0} />
      {children}
    </Component>
  );
};

export const IsometricPolygon = forwardRef(
  IsometricPolygonImplementation,
) as PolymorphicComponent<"div", IsometricPolygonBaseProps>;
