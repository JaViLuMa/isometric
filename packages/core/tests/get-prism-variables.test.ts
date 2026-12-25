import { describe, expect, it } from "vitest";
import { getPrismVariables } from "../src/variables/get-prism-variables";

describe("getPrismVariables", () => {
  it("adds units to the size and depth but not to the sides", () => {
    expect(
      getPrismVariables({ sides: 6, size: 4, depth: "50px" }),
    ).toMatchObject({
      "--isometric-prism-sides": "6",
      "--isometric-prism-size": "4rem",
      "--isometric-prism-depth": "50px",
    });
  });

  it("makes the top as wide as the base by default", () => {
    const variables = getPrismVariables({ sides: 6, size: 4, depth: 5 });

    expect(variables["--isometric-prism-top-size"]).toBe("4rem");
  });

  it("closes the top when its size is 0", () => {
    const variables = getPrismVariables({
      sides: 6,
      size: 4,
      depth: 5,
      topSize: 0,
    });

    expect(variables["--isometric-prism-top-size"]).toBe("0rem");
  });

  it("gives the outline one corner per side", () => {
    const variables = getPrismVariables({ sides: 4, size: 4, depth: 5 });

    expect(variables["--isometric-prism-outline"]).toBe(
      "14.645% 85.355%, 14.645% 14.645%, 85.355% 14.645%, 85.355% 85.355%",
    );
  });

  it.each([2, 0, -3, 4.5, Number.NaN])("rejects %s sides", (sides) => {
    expect(() => getPrismVariables({ sides, size: 4, depth: 5 })).toThrow(
      RangeError,
    );
  });
});
