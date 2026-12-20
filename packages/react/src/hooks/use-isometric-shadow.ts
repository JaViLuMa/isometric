import { getShadowVariables } from "isometric-core";
import { useMemo } from "react";
import type { Shadow } from "../types/shadow";

export function useIsometricShadow(shadow?: Shadow) {
  return useMemo(() => getShadowVariables(shadow), [shadow]);
}
