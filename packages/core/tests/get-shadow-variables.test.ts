import { describe, expect, it } from "vitest";
import { getShadowVariables } from "../src/variables/get-shadow-variables";

describe("getShadowVariables", () => {
  it("returns undefined without a shadow", () => {
    expect(getShadowVariables()).toBeUndefined();
  });

  it("maps a numeric distance", () => {
    expect(
      getShadowVariables({ distance: 2, spacingX: 1, spacingY: -0.5 }),
    ).toEqual({
      "--isometric-shadow-distance": "2",
      "--isometric-shadow-distance-with-unit": "2rem",
      "--isometric-shadow-spacing-x": "1",
      "--isometric-shadow-spacing-y": "-0.5",
    });
  });

  it("strips the unit from a string distance", () => {
    expect(
      getShadowVariables({ distance: "1.5px", spacingX: 0, spacingY: 0 }),
    ).toEqual({
      "--isometric-shadow-distance": "1.5",
      "--isometric-shadow-distance-with-unit": "1.5px",
      "--isometric-shadow-spacing-x": "0",
      "--isometric-shadow-spacing-y": "0",
    });
  });
});
