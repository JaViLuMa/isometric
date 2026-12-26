import { describe, expect, it } from "vitest";
import { getCellPosition } from "../src/utils/get-cell-position";

describe("getCellPosition", () => {
  it("multiplies the cell by the tile", () => {
    expect(getCellPosition({ x: 2, y: 1 }, 4)).toEqual({
      top: 4,
      left: 8,
      elevation: 0,
    });
  });

  it("doubles the elevation, because the CSS halves it", () => {
    expect(getCellPosition({ x: 0, y: 0, z: 1 }, 4).elevation).toBe(8);
  });

  it("accepts fractions and negative numbers", () => {
    expect(getCellPosition({ x: 1.5, y: -1, z: 0.5 }, 4)).toEqual({
      top: -4,
      left: 6,
      elevation: 4,
    });
  });

  it("treats a string that only contains a number as a number", () => {
    expect(getCellPosition({ x: 2, y: 1 }, "4")).toEqual({
      top: 4,
      left: 8,
      elevation: 0,
    });
  });

  it.each(["40px", "var(--tile)"])("uses calc() for %s", (tile) => {
    expect(getCellPosition({ x: 2, y: 1, z: 1 }, tile)).toEqual({
      top: `calc(${tile} * 1)`,
      left: `calc(${tile} * 2)`,
      elevation: `calc(${tile} * 2)`,
    });
  });
});
