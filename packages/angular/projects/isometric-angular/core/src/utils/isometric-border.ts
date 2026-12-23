import { computed, type Signal } from "@angular/core";
import { getBorderVariables } from "isometric-core";
import type { Border, CSSVariables } from "isometric-core";

export function isometricBorder(
  border: Signal<Border | undefined>,
  suffix = "",
): Signal<CSSVariables | undefined> {
  return computed(() => {
    const borderValue = border();

    return getBorderVariables(borderValue, suffix);
  });
}
