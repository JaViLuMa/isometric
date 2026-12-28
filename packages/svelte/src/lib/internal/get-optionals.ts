import {
  getPositionVariables,
  getRotationVariables,
  getShadowAnimationVariables,
  getShadowVariables,
} from "isometric-core";
import type { CSSVariables } from "isometric-core";
import type { Optionals } from "../types/optionals.types.ts";

export function getOptionals(optionals: Optionals) {
  const position = getPositionVariables(optionals.position);
  const shadow = getShadowVariables(optionals.shadow);
  const shadowAnimation = getShadowAnimationVariables(
    optionals.shadowAnimation,
  );
  const rotation = getRotationVariables(optionals.rotation);

  const variables: CSSVariables = {
    ...position,
    ...shadow,
    ...shadowAnimation,
    ...rotation,
  };

  const classes = [
    position && "isometric-position",
    (shadow || shadowAnimation) && "isometric-shadow",
    shadowAnimation && "isometric-shadow-animation",
    rotation && "isometric-rotation",
  ];

  return { classes, variables };
}
