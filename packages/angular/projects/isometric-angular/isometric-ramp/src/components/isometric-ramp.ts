import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  input,
  computed,
} from "@angular/core";
import {
  ɵisometricSize as isometricSize,
  ɵisometricBorder as isometricBorder,
  ɵisometricPosition as isometricPosition,
  ɵisometricShadow as isometricShadow,
  ɵisometricShadowAnimation as isometricShadowAnimation,
  ɵisometricRotation as isometricRotation,
  ɵgetCorrectValue as getCorrectValue,
  type SizeProps,
  type Border,
  type Position,
  type Shadow,
  type ShadowAnimation,
  type Rotation,
  type ɵCSSVariables as CSSVariables,
} from "isometric-angular/core";
import { RAMP_DIRECTION_CLASSES, type RampDirection } from "isometric-core";

@Component({
  selector: "[isometric-ramp]",
  host: {
    class: "isometric-ramp",
    "[class.isometric-position]": "!!positionVariables()",
    "[class.isometric-shadow]":
      "!!shadowVariables() || !!shadowAnimationVariables()",
    "[class.isometric-shadow-animation]": "!!shadowAnimationVariables()",
    "[class.isometric-rotation]": "!!rotationVariables()",
    "[class]": "directionClass()",
    "[style]": "styles()",
  },
  template: ` <ng-content /> `,
  styleUrl: "../styles/isometric-ramp.styles.css",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IsometricRamp {
  readonly size = input.required<SizeProps>();
  readonly depth = input.required<number | string>();
  readonly border = input<Border>();
  readonly position = input<Position>();
  readonly shadow = input<Shadow>();
  readonly shadowAnimation = input<ShadowAnimation>();
  readonly rotation = input<Rotation>();
  readonly direction = input<RampDirection>("front-left");

  protected readonly sizeVariables = isometricSize(this.size, "ramp");
  protected readonly borderVariables = isometricBorder(this.border, "-ramp");
  protected readonly positionVariables = isometricPosition(this.position);
  protected readonly shadowVariables = isometricShadow(this.shadow);
  protected readonly shadowAnimationVariables = isometricShadowAnimation(
    this.shadowAnimation,
  );
  protected readonly rotationVariables = isometricRotation(this.rotation);
  protected readonly directionClass = computed(
    () => RAMP_DIRECTION_CLASSES[this.direction()],
  );

  protected readonly styles = computed<CSSVariables>(() => ({
    ...this.sizeVariables(),
    ...this.borderVariables(),
    ...this.positionVariables(),
    ...this.shadowVariables(),
    ...this.shadowAnimationVariables(),
    ...this.rotationVariables(),
    "--isometric-ramp-depth": getCorrectValue(this.depth()),
  }));
}
