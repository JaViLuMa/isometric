import { computed, type Signal } from "@angular/core";
import { getRotationVariables } from "isometric-core";
import type { CSSVariables, Rotation } from "isometric-core";

export function isometricRotation(
  rotation: Signal<Rotation | undefined>,
): Signal<CSSVariables | undefined> {
  return computed(() => {
    const rotationValue = rotation();

    if (!rotationValue) {
      return undefined;
    }

    return getRotationVariables(rotationValue);
  });
}
