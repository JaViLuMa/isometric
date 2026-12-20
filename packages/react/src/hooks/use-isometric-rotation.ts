import { getRotationVariables } from "isometric-core";
import { useMemo } from "react";
import type { Rotation } from "isometric-core";

export function useIsometricRotation(rotation?: Rotation) {
  return useMemo(() => getRotationVariables(rotation), [rotation]);
}
