import { computed, type Signal } from "@angular/core";
import { getShadowVariables } from "isometric-core";
import type { CSSVariables, Shadow } from "isometric-core";

export function isometricShadow(
  shadow: Signal<Shadow | undefined>,
): Signal<CSSVariables | undefined> {
  return computed(() => {
    const shadowValue = shadow();

    if (!shadowValue) {
      return undefined;
    }

    return getShadowVariables(shadowValue);
  });
}
