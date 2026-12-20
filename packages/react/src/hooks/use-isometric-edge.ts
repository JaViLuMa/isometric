import { getEdgeVariables } from "isometric-core";
import { useMemo } from "react";
import type { Edge } from "isometric-core";

export function useIsometricEdge(edge?: Edge) {
  return useMemo(() => getEdgeVariables(edge), [edge]);
}
