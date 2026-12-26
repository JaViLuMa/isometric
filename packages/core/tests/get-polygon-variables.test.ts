import { describe, expect, it } from "vitest";
import { getPolygonVariables } from "../src/variables/get-polygon-variables";
import { getPrismVariables } from "../src/variables/get-prism-variables";

describe("getPolygonVariables", () => {
  it("makes the plane as wide as it is high", () => {
    expect(getPolygonVariables({ sides: 6, size: 4 })).toMatchObject({
      "--isometric-plane-width": "4rem",
      "--isometric-plane-height": "4rem",
      "--isometric-polygon-sides": "6",
    });
  });

  it("keeps a size with a unit", () => {
    expect(getPolygonVariables({ sides: 6, size: "50px" })).toMatchObject({
      "--isometric-plane-width": "50px",
      "--isometric-plane-height": "50px",
    });
  });

  it("has the same outline as a prism", () => {
    const polygon = getPolygonVariables({ sides: 5, size: 4 });
    const prism = getPrismVariables({ sides: 5, size: 4, depth: 1 });

    expect(polygon["--isometric-polygon-outline"]).toBe(
      prism["--isometric-prism-outline"],
    );
  });

  it("rejects fewer than 3 sides", () => {
    expect(() => getPolygonVariables({ sides: 2, size: 4 })).toThrow(
      RangeError,
    );
  });
});
