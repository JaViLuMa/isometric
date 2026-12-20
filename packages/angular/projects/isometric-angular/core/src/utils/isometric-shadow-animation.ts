import { computed, type Signal } from "@angular/core";
import { getShadowAnimationVariables } from "isometric-core";
import type { CSSVariables, ShadowAnimation } from "isometric-core";

export function isometricShadowAnimation(
  shadowAnimation: Signal<ShadowAnimation | undefined>,
): Signal<CSSVariables | undefined> {
  return computed(() => {
    const shadowAnimationValue = shadowAnimation();

    if (!shadowAnimationValue) {
      return undefined;
    }

    return getShadowAnimationVariables(shadowAnimationValue);
  });
}
