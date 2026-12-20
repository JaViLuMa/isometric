import { describe, expect, it } from "vitest";
import { getEdgeVariables } from "../src/variables/get-edge-variables";

describe("getEdgeVariables", () => {
  it("returns undefined without an edge", () => {
    expect(getEdgeVariables()).toBeUndefined();
  });

  it("maps every property", () => {
    expect(getEdgeVariables({ depth: 4, color: "blue" })).toEqual({
      "--isometric-edge-depth": "4px",
      "--isometric-edge-color": "blue",
    });
  });

  it("uses defaults for missing properties", () => {
    expect(getEdgeVariables({})).toEqual({
      "--isometric-edge-depth": "0px",
      "--isometric-edge-color": "#fff",
    });
  });
});
