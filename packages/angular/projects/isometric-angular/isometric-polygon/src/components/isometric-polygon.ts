import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  ViewEncapsulation,
} from "@angular/core";
import {
  ɵisometricBorder as isometricBorder,
  ɵisometricEdge as isometricEdge,
  ɵisometricPosition as isometricPosition,
  ɵisometricShadow as isometricShadow,
  ɵisometricShadowAnimation as isometricShadowAnimation,
  ɵisometricRotation as isometricRotation,
  type Border,
  type Edge,
  type Position,
  type Shadow,
  type ShadowAnimation,
  type Rotation,
  type ɵCSSVariables as CSSVariables,
} from "isometric-angular/core";
import {
  getPolygonVariables,
  PLANE_ORIENTATION_CLASSES,
  type PlaneOrientation,
} from "isometric-core";

@Component({
  selector: "[isometric-polygon]",
  host: {
    class: "isometric-plane isometric-polygon",
    "[class.isometric-position]": "!!positionVariables()",
    "[class.isometric-edge]": "!!edgeVariables()",
    "[class.isometric-shadow]":
      "!!shadowVariables() || !!shadowAnimationVariables()",
    "[class.isometric-shadow-animation]": "!!shadowAnimationVariables()",
    "[class.isometric-rotation]": "!!rotationVariables()",
    "[class]": "orientationClass()",
    "[style]": "styles()",
  },
  template: `
    <div class="isometric-polygon-face">
      @for (line of lines(); track line) {
        <div
          class="isometric-polygon-line"
          [style.--isometric-polygon-side]="line"
        ></div>
      }
    </div>
    <ng-content />
  `,
  styleUrl: "../styles/isometric-polygon.styles.css",
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IsometricPolygon {
  readonly sides = input.required<number>();
  readonly size = input.required<number | string>();
  readonly color = input("#000");
  readonly position = input<Position>();
  readonly border = input<Border>();
  readonly edge = input<Edge>();
  readonly shadow = input<Shadow>();
  readonly shadowAnimation = input<ShadowAnimation>();
  readonly rotation = input<Rotation>();
  readonly orientation = input<PlaneOrientation>("floor");

  protected readonly borderVariables = isometricBorder(this.border, "-polygon");
  protected readonly positionVariables = isometricPosition(this.position);
  protected readonly edgeVariables = isometricEdge(this.edge);
  protected readonly shadowVariables = isometricShadow(this.shadow);
  protected readonly shadowAnimationVariables = isometricShadowAnimation(
    this.shadowAnimation,
  );
  protected readonly rotationVariables = isometricRotation(this.rotation);

  protected readonly orientationClass = computed(
    () => PLANE_ORIENTATION_CLASSES[this.orientation()],
  );

  /** The border is drawn with one line per side. */
  protected readonly lines = computed(() =>
    Array.from(
      { length: this.border() ? this.sides() : 0 },
      (_, index) => index + 1,
    ),
  );

  protected readonly styles = computed<CSSVariables>(() => ({
    ...getPolygonVariables({ sides: this.sides(), size: this.size() }),
    ...this.borderVariables(),
    ...this.positionVariables(),
    ...this.edgeVariables(),
    ...this.shadowVariables(),
    ...this.shadowAnimationVariables(),
    ...this.rotationVariables(),
    "--isometric-plane-color": this.color(),
  }));
}
