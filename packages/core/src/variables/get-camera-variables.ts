import { getCorrectValue } from "../utils/get-correct-value";
import type { Camera } from "../types/camera.types";

const TILT_VARIABLE = `--isometric-camera-tilt`;
const TURN_VARIABLE = `--isometric-camera-turn`;
const TARGET_TOP_VARIABLE = `--isometric-camera-target-top`;
const TARGET_LEFT_VARIABLE = `--isometric-camera-target-left`;

export function getCameraVariables(camera?: Camera) {
  if (!camera) {
    return undefined;
  }

  return {
    [TILT_VARIABLE]: getCorrectValue(camera.tilt ?? 60, "deg"),
    [TURN_VARIABLE]: getCorrectValue(camera.turn ?? 45, "deg"),
    [TARGET_TOP_VARIABLE]: getCorrectValue(camera.target?.top),
    [TARGET_LEFT_VARIABLE]: getCorrectValue(camera.target?.left),
  };
}
