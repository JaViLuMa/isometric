import { describe, expect, it } from "vitest";
import { getOutline } from "../src/utils/get-outline";

describe("getOutline", () => {
  it("returns one corner per side", () => {
    expect(getOutline(4)).toBe(
      "14.645% 85.355%, 14.645% 14.645%, 85.355% 14.645%, 85.355% 85.355%",
    );
  });

  it.each([2, 0, -3, 4.5, Number.NaN])("rejects %s sides", (sides) => {
    expect(() => getOutline(sides)).toThrow(RangeError);
  });
});
