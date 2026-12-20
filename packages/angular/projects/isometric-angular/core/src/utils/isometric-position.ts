import { computed, type Signal } from "@angular/core";
import { getPositionVariables } from "isometric-core";
import type { CSSVariables, Position } from "isometric-core";

export function isometricPosition(
  position: Signal<Position | undefined>,
): Signal<CSSVariables | undefined> {
  return computed(() => {
    const positionValue = position();

    if (!positionValue) {
      return undefined;
    }

    return getPositionVariables(positionValue);
  });
}
