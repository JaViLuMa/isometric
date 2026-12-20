import { describe, expect, it } from "vitest";
import { getSizeVariables } from "../src/variables/get-size-variables";

describe("getSizeVariables", () => {
  it("uses a number for both width and height", () => {
    expect(getSizeVariables(5, "plane")).toEqual({
      "--isometric-plane-width": "5rem",
      "--isometric-plane-height": "5rem",
    });
  });

  it("uses a string for both width and height", () => {
    expect(getSizeVariables("50px", "cube")).toEqual({
      "--isometric-cube-width": "50px",
      "--isometric-cube-height": "50px",
    });
  });

  it("maps width and height separately", () => {
    expect(getSizeVariables({ width: 5, height: "10%" }, "grid")).toEqual({
      "--isometric-grid-width": "5rem",
      "--isometric-grid-height": "10%",
    });
  });
});
