import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  input,
  computed,
} from "@angular/core";
import {
  ɵisometricBorder as isometricBorder,
  ɵisometricPosition as isometricPosition,
  ɵisometricShadow as isometricShadow,
  ɵisometricShadowAnimation as isometricShadowAnimation,
  ɵisometricRotation as isometricRotation,
  type Border,
  type Position,
  type Shadow,
  type ShadowAnimation,
  type Rotation,
  type ɵCSSVariables as CSSVariables,
} from "isometric-angular/core";
import { getPrismVariables } from "isometric-core";

@Component({
  selector: "[isometric-prism]",
  host: {
    class: "isometric-prism",
    "[class.isometric-prism-tapered]": "topSize() !== undefined",
    "[class.isometric-position]": "!!positionVariables()",
    "[class.isometric-shadow]":
      "!!shadowVariables() || !!shadowAnimationVariables()",
    "[class.isometric-shadow-animation]": "!!shadowAnimationVariables()",
    "[class.isometric-rotation]": "!!rotationVariables()",
    "[style]": "styles()",
  },
  template: ` <ng-content /> `,
  styleUrl: "../styles/isometric-prism.styles.css",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IsometricPrism {
  readonly sides = input.required<number>();
  readonly size = input.required<number | string>();
  readonly depth = input.required<number | string>();
  readonly topSize = input<number | string>();
  readonly border = input<Border>();
  readonly position = input<Position>();
  readonly shadow = input<Shadow>();
  readonly shadowAnimation = input<ShadowAnimation>();
  readonly rotation = input<Rotation>();

  protected readonly borderVariables = isometricBorder(this.border, "-prism");
  protected readonly positionVariables = isometricPosition(this.position);
  protected readonly shadowVariables = isometricShadow(this.shadow);
  protected readonly shadowAnimationVariables = isometricShadowAnimation(
    this.shadowAnimation,
  );
  protected readonly rotationVariables = isometricRotation(this.rotation);

  protected readonly styles = computed<CSSVariables>(() => ({
    ...getPrismVariables({
      sides: this.sides(),
      size: this.size(),
      depth: this.depth(),
      topSize: this.topSize(),
    }),
    ...this.borderVariables(),
    ...this.positionVariables(),
    ...this.shadowVariables(),
    ...this.shadowAnimationVariables(),
    ...this.rotationVariables(),
  }));
}
