import { computed, Directive, input } from "@angular/core";
import { CUBE_SIDE_CLASSES } from "isometric-core";
import type { CubeSides } from "isometric-core";

@Directive({
  selector: "[isometricCubeSide]",
  host: {
    "[class]": "sideClass()",
  },
})
export class IsometricCubeSide {
  readonly side = input.required<CubeSides>({
    alias: "isometricCubeSide",
  });

  protected readonly sideClass = computed(() => CUBE_SIDE_CLASSES[this.side()]);
}
