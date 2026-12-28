import type {
  Position,
  Rotation,
  Shadow,
  ShadowAnimation,
} from "isometric-core";

export interface Optionals {
  position?: Position | undefined;
  shadow?: Shadow | undefined;
  shadowAnimation?: ShadowAnimation | undefined;
  rotation?: Rotation | undefined;
}
