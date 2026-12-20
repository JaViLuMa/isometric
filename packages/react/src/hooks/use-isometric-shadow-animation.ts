import { getShadowAnimationVariables } from "isometric-core";
import { useMemo } from "react";
import type { ShadowAnimation } from "isometric-core";

export function useIsometricShadowAnimation(shadowAnimation?: ShadowAnimation) {
  return useMemo(
    () => getShadowAnimationVariables(shadowAnimation),
    [shadowAnimation],
  );
}
