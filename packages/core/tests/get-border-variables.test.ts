import { describe, expect, it } from "vitest";
import { getBorderVariables } from "../src/variables/get-border-variables";

describe("getBorderVariables", () => {
  it("returns undefined without a border", () => {
    expect(getBorderVariables()).toBeUndefined();
  });

  it("maps every property", () => {
    expect(
      getBorderVariables({ size: 2, style: "dashed", color: "red" }),
    ).toEqual({
      "--isometric-border-size": "2px",
      "--isometric-border-style": "dashed",
      "--isometric-border-color": "red",
    });
  });

  it("uses defaults for missing properties", () => {
    expect(getBorderVariables({})).toEqual({
      "--isometric-border-size": "0px",
      "--isometric-border-style": "solid",
      "--isometric-border-color": "#000",
    });
  });

  it("adds the suffix to every variable", () => {
    expect(getBorderVariables({ size: "0.5rem" }, "-cube")).toEqual({
      "--isometric-border-size-cube": "0.5rem",
      "--isometric-border-style-cube": "solid",
      "--isometric-border-color-cube": "#000",
    });
  });
});
