import { describe, expect, it } from "vitest";
import { getCorrectValue } from "../src/utils/get-correct-value";

describe("getCorrectValue", () => {
  it("adds rem to numbers by default", () => {
    expect(getCorrectValue(2)).toBe("2rem");
    expect(getCorrectValue(-1.5)).toBe("-1.5rem");
  });

  it("adds the given unit to numbers", () => {
    expect(getCorrectValue(2, "px")).toBe("2px");
  });

  it("keeps strings as they are", () => {
    expect(getCorrectValue("50%", "px")).toBe("50%");
  });

  it.each([undefined, 0, ""])("returns zero with the unit for %j", (value) => {
    expect(getCorrectValue(value)).toBe("0rem");
    expect(getCorrectValue(value, "deg")).toBe("0deg");
  });
});
