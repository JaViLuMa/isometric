import clsx from "clsx";
import { forwardRef } from "react";
import { useIsometricCamera } from "../../../hooks/use-isometric-camera";
import type {
  PolymorphicComponent,
  PolymorphicRef,
} from "../../../types/polymorphic";
import type {
  IsometricBaseProps,
  IsometricProps,
} from "../types/isometric.types";

const IsometricImplementation = (
  props: IsometricProps,
  ref: PolymorphicRef<"div">,
) => {
  const { as, className, children, camera, style, ...rest } = props;

  const Component = as ?? "div";

  const cameraVariables = useIsometricCamera(camera);

  return (
    <Component
      className="isometric-container"
      ref={ref}
      style={{ ...cameraVariables, ...style }}
      {...rest}
    >
      <div className={clsx("isometric", className)}>{children}</div>
    </Component>
  );
};

export const Isometric = forwardRef(
  IsometricImplementation,
) as PolymorphicComponent<"div", IsometricBaseProps>;
