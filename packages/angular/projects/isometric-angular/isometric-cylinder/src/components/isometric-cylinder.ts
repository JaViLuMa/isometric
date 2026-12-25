import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  ViewEncapsulation,
} from "@angular/core";
import {
  ɵisometricPosition as isometricPosition,
  ɵisometricShadow as isometricShadow,
  ɵisometricShadowAnimation as isometricShadowAnimation,
  ɵgetCorrectValue as getCorrectValue,
  type Position,
  type Shadow,
  type ShadowAnimation,
  type ɵCSSVariables as CSSVariables,
} from "isometric-angular/core";

@Component({
  selector: "[isometric-cylinder]",
  host: {
    class: "isometric-cylinder",
    "[class.isometric-position]": "!!positionVariables()",
    "[class.isometric-shadow]":
      "!!shadowVariables() || !!shadowAnimationVariables()",
    "[class.isometric-shadow-animation]": "!!shadowAnimationVariables()",
    "[style]": "styles()",
  },
  template: `
    <div class="isometric-cylinder-cap">
      <ng-content />
    </div>
  `,
  styleUrl: "../styles/isometric-cylinder.styles.css",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IsometricCylinder {
  readonly size = input.required<string | number>();
  readonly depth = input.required<string | number>();
  readonly color = input("#000");
  readonly position = input<Position>();
  readonly shadow = input<Shadow>();
  readonly shadowAnimation = input<ShadowAnimation>();

  protected readonly positionVariables = isometricPosition(this.position);
  protected readonly shadowVariables = isometricShadow(this.shadow);
  protected readonly shadowAnimationVariables = isometricShadowAnimation(
    this.shadowAnimation,
  );

  protected readonly styles = computed<CSSVariables>(() => ({
    ...this.positionVariables(),
    ...this.shadowVariables(),
    ...this.shadowAnimationVariables(),
    "--isometric-cylinder-size": getCorrectValue(this.size()),
    "--isometric-cylinder-depth": getCorrectValue(this.depth()),
    "--isometric-cylinder-color": this.color(),
  }));
}
