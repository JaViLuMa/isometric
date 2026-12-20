import { describe, expect, it } from "vitest";
import { getPositionVariables } from "../src/variables/get-position-variables";

describe("getPositionVariables", () => {
  it("returns undefined without a position", () => {
    expect(getPositionVariables()).toBeUndefined();
  });

  it("maps every property", () => {
    expect(
      getPositionVariables({ top: 1, left: "20px", elevation: -3 }),
    ).toEqual({
      "--isometric-position-top": "1rem",
      "--isometric-position-left": "20px",
      "--isometric-position-elevation": "-3rem",
    });
  });

  it("uses zero for missing properties", () => {
    expect(getPositionVariables({ top: 1 })).toEqual({
      "--isometric-position-top": "1rem",
      "--isometric-position-left": "0rem",
      "--isometric-position-elevation": "0rem",
    });
  });
});
