import { computed, Directive, input } from "@angular/core";
import {
  ɵisometricBorder as isometricBorder,
  type Border,
} from "isometric-angular/core";
import { ROOF_SIDE_CLASSES } from "isometric-core";
import type { RoofSides } from "isometric-core";

@Directive({
  selector: "[isometricRoofSide]",
  host: {
    "[class]": "sideClass()",
    "[style]": "borderVariables()",
  },
})
export class IsometricRoofSide {
  readonly side = input.required<RoofSides>({
    alias: "isometricRoofSide",
  });
  readonly border = input<Border>();

  protected readonly sideClass = computed(() => ROOF_SIDE_CLASSES[this.side()]);
  protected readonly borderVariables = isometricBorder(this.border, "-roof");
}
