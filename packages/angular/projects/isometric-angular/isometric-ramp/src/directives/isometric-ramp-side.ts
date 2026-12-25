import { computed, Directive, input } from "@angular/core";
import {
  ɵisometricBorder as isometricBorder,
  type Border,
} from "isometric-angular/core";
import { RAMP_SIDE_CLASSES } from "isometric-core";
import type { RampSides } from "isometric-core";

@Directive({
  selector: "[isometricRampSide]",
  host: {
    "[class]": "sideClass()",
    "[style]": "borderVariables()",
  },
})
export class IsometricRampSide {
  readonly side = input.required<RampSides>({
    alias: "isometricRampSide",
  });
  readonly border = input<Border>();

  protected readonly sideClass = computed(() => RAMP_SIDE_CLASSES[this.side()]);
  protected readonly borderVariables = isometricBorder(this.border, "-ramp");
}
