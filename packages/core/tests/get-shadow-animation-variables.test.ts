import { describe, expect, it } from "vitest";
import { getShadowAnimationVariables } from "../src/variables/get-shadow-animation-variables";

describe("getShadowAnimationVariables", () => {
  it("returns undefined without a shadow animation", () => {
    expect(getShadowAnimationVariables()).toBeUndefined();
  });

  it("maps every property and starts the shadow at from", () => {
    expect(
      getShadowAnimationVariables({
        from: 1,
        to: "40px",
        spacingX: 2,
        spacingY: 3,
        delay: 0.5,
        duration: 4,
        options: "infinite alternate",
      }),
    ).toEqual({
      "--isometric-shadow-distance": "1",
      "--isometric-shadow-distance-with-unit": "1rem",
      "--isometric-shadow-spacing-x": "2",
      "--isometric-shadow-spacing-y": "3",
      "--isometric-shadow-animation-from": "1",
      "--isometric-shadow-animation-from-with-unit": "1rem",
      "--isometric-shadow-animation-to": "40",
      "--isometric-shadow-animation-to-with-unit": "40px",
      "--isometric-shadow-animation-delay": "0.5s",
      "--isometric-shadow-animation-duration": "4s",
      "--isometric-shadow-animation-options": "infinite alternate",
    });
  });

  it("uses defaults for missing properties", () => {
    expect(
      getShadowAnimationVariables({ from: 1, to: 2, spacingX: 0, spacingY: 0 }),
    ).toMatchObject({
      "--isometric-shadow-animation-delay": "0s",
      "--isometric-shadow-animation-duration": "1s",
      "--isometric-shadow-animation-options": "normal",
    });
  });

  it("keeps a zero duration", () => {
    expect(
      getShadowAnimationVariables({
        from: 1,
        to: 2,
        spacingX: 0,
        spacingY: 0,
        duration: 0,
      }),
    ).toMatchObject({
      "--isometric-shadow-animation-duration": "0s",
    });
  });
});
