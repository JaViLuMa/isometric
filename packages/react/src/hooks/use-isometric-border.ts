import { getBorderVariables } from "isometric-core";
import { useMemo } from "react";
import type { Border } from "isometric-core";

export function useIsometricBorder(border?: Border, suffix = "") {
  return useMemo(() => getBorderVariables(border, suffix), [border, suffix]);
}
