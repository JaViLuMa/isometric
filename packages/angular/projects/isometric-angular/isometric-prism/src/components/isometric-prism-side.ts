import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  ViewEncapsulation,
} from "@angular/core";
import {
  ɵisometricBorder as isometricBorder,
  type Border,
} from "isometric-angular/core";
import { PRISM_SIDE_CLASSES, type PrismSides } from "isometric-core";
import { IsometricPrism } from "./isometric-prism";

@Component({
  // Named like the side directives of the other shapes.
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: "[isometricPrismSide]",
  host: {
    "[class]": "sideClass()",
    "[style]": "borderVariables()",
    "[style.--isometric-prism-side]": "wall()",
  },
  template: `
    <ng-content />
    @for (line of lines(); track line) {
      <div
        class="isometric-prism-line"
        [style.--isometric-prism-side]="line"
      ></div>
    }
  `,
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IsometricPrismSide {
  private readonly prism = inject(IsometricPrism);

  readonly side = input.required<PrismSides>({
    alias: "isometricPrismSide",
  });
  readonly border = input<Border>();

  protected readonly borderVariables = isometricBorder(this.border, "-prism");
  protected readonly wall = computed(() => {
    const side = this.side();

    return typeof side === "number" ? side : undefined;
  });
  protected readonly sideClass = computed(() => {
    const side = this.side();

    return PRISM_SIDE_CLASSES[typeof side === "number" ? "wall" : side];
  });
  /** The top and the bottom draw their border with one line per wall. */
  protected readonly lines = computed(() =>
    this.wall() === undefined
      ? Array.from({ length: this.prism.sides() }, (_, index) => index + 1)
      : [],
  );
}
