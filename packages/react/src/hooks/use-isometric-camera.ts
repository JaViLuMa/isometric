import { getCameraVariables } from "isometric-core";
import { useMemo } from "react";
import type { Camera } from "isometric-core";

export function useIsometricCamera(camera?: Camera) {
  return useMemo(() => getCameraVariables(camera), [camera]);
}
