import { describe, expect, it } from "vitest";
import { getRotationVariables } from "../src/variables/get-rotation-variables";

describe("getRotationVariables", () => {
  it("returns undefined without a rotation", () => {
    expect(getRotationVariables()).toBeUndefined();
  });

  it("maps every property", () => {
    expect(
      getRotationVariables({ from: 45, to: "0.5turn", delay: 1, duration: 2 }),
    ).toEqual({
      "--isometric-rotation-from": "45deg",
      "--isometric-rotation-to": "0.5turn",
      "--isometric-rotation-delay": "1s",
      "--isometric-rotation-duration": "2s",
    });
  });

  it("uses defaults for a missing delay and duration", () => {
    expect(getRotationVariables({ from: 0, to: 360 })).toEqual({
      "--isometric-rotation-from": "0deg",
      "--isometric-rotation-to": "360deg",
      "--isometric-rotation-delay": "0s",
      "--isometric-rotation-duration": "1s",
    });
  });

  it("keeps a zero duration", () => {
    expect(
      getRotationVariables({ from: 0, to: 360, duration: 0 }),
    ).toMatchObject({
      "--isometric-rotation-duration": "0s",
    });
  });
});
