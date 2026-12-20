import { computed, type Signal } from "@angular/core";
import { getEdgeVariables } from "isometric-core";
import type { CSSVariables, Edge } from "isometric-core";

export function isometricEdge(
  edge: Signal<Edge | undefined>,
): Signal<CSSVariables | undefined> {
  return computed(() => {
    const edgeValue = edge();

    if (!edgeValue) {
      return undefined;
    }

    return getEdgeVariables(edgeValue);
  });
}
