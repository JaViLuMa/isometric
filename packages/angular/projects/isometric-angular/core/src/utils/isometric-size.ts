import { computed, type Signal } from "@angular/core";
import { getSizeVariables } from "isometric-core";
import type {
  CSSVariables,
  IsometricElements,
  SizeProps,
} from "isometric-core";

export function isometricSize(
  size: Signal<SizeProps>,
  element: IsometricElements,
): Signal<CSSVariables> {
  return computed(() => {
    const sizeValue = size();

    return getSizeVariables(sizeValue, element);
  });
}
