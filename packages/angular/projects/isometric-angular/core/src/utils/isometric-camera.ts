import { computed, type Signal } from "@angular/core";
import { getCameraVariables } from "isometric-core";
import type { Camera, CSSVariables } from "isometric-core";

export function isometricCamera(
  camera: Signal<Camera | undefined>,
): Signal<CSSVariables | undefined> {
  return computed(() => {
    const cameraValue = camera();

    return getCameraVariables(cameraValue);
  });
}
