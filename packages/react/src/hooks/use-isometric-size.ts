import { getSizeVariables } from "isometric-core";
import { useMemo } from "react";
import type { IsometricElements, SizeProps } from "isometric-core";

export function useIsometricSize(size: SizeProps, element: IsometricElements) {
  return useMemo(() => getSizeVariables(size, element), [size, element]);
}
