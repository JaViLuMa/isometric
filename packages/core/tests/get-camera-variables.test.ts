import { describe, expect, it } from "vitest";
import { getCameraVariables } from "../src/variables/get-camera-variables";

describe("getCameraVariables", () => {
  it("returns undefined without a camera", () => {
    expect(getCameraVariables()).toBeUndefined();
  });

  it("maps every property", () => {
    expect(
      getCameraVariables({
        tilt: 30,
        turn: "0.5turn",
        target: { top: 6, left: "40px" },
      }),
    ).toEqual({
      "--isometric-camera-tilt": "30deg",
      "--isometric-camera-turn": "0.5turn",
      "--isometric-camera-target-top": "6rem",
      "--isometric-camera-target-left": "40px",
    });
  });

  it("uses the default view for missing properties", () => {
    expect(getCameraVariables({})).toEqual({
      "--isometric-camera-tilt": "60deg",
      "--isometric-camera-turn": "45deg",
      "--isometric-camera-target-top": "0rem",
      "--isometric-camera-target-left": "0rem",
    });
  });

  it("keeps angles of zero", () => {
    expect(getCameraVariables({ tilt: 0, turn: 0 })).toMatchObject({
      "--isometric-camera-tilt": "0deg",
      "--isometric-camera-turn": "0deg",
    });
  });
});
