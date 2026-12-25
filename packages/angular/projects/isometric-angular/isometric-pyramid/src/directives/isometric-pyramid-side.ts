import { computed, Directive, input } from "@angular/core";
import {
  ɵisometricBorder as isometricBorder,
  type Border,
} from "isometric-angular/core";
import { PYRAMID_SIDE_CLASSES } from "isometric-core";
import type { PyramidSides } from "isometric-core";

@Directive({
  selector: "[isometricPyramidSide]",
  host: {
    "[class]": "sideClass()",
    "[style]": "borderVariables()",
  },
})
export class IsometricPyramidSide {
  readonly side = input.required<PyramidSides>({
    alias: "isometricPyramidSide",
  });
  readonly border = input<Border>();

  protected readonly sideClass = computed(
    () => PYRAMID_SIDE_CLASSES[this.side()],
  );
  protected readonly borderVariables = isometricBorder(this.border, "-pyramid");
}
