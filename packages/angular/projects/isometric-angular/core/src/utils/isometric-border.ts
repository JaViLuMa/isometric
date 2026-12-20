import { computed, type Signal } from "@angular/core";
import { getBorderVariables } from "isometric-core";
import type { Border, CSSVariables } from "isometric-core";

export function isometricBorder(
  border: Signal<Border | undefined>,
  suffix: Signal<string> | string = "",
): Signal<CSSVariables | undefined> {
  return computed(() => {
    const borderValue = border();

    if (!borderValue) {
      return undefined;
    }

    const suffixValue = typeof suffix === "string" ? suffix : suffix();

    return getBorderVariables(borderValue, suffixValue);
  });
}
