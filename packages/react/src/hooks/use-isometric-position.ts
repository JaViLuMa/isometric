import { getPositionVariables } from "isometric-core";
import { useMemo } from "react";
import type { Position } from "isometric-core";

export function useIsometricPosition(position?: Position) {
  return useMemo(() => getPositionVariables(position), [position]);
}
