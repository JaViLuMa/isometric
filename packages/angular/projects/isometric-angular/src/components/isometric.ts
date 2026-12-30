import {
  ChangeDetectionStrategy,
  Component,
  input,
  ViewEncapsulation,
} from "@angular/core";
import {
  ɵisometricCamera as isometricCamera,
  type Camera,
  type ClassValue,
} from "isometric-angular/core";

@Component({
  selector: "[isometric-root]",
  host: {
    class: "isometric-container",
    "[style]": "cameraVariables()",
  },
  template: `
    <div class="isometric" [class]="isometricClass()">
      <ng-content />
    </div>
  `,
  styleUrls: ["../styles/isometric.css", "../styles/isometric.styles.css"],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Isometric {
  readonly isometricClass = input<ClassValue>();
  readonly camera = input<Camera>();

  protected readonly cameraVariables = isometricCamera(this.camera);
}
