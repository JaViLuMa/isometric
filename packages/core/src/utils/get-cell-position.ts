import type { Cell } from "../types/cell.types";
import type { Position } from "../types/position.types";

function multiplyLength(length: string | number, count: number) {
  const value = Number(length);

  return Number.isFinite(value) ? value * count : `calc(${length} * ${count})`;
}

export function getCellPosition(cell: Cell, tile: string | number): Position {
  const { x, y, z = 0 } = cell;

  return {
    top: multiplyLength(tile, y),
    left: multiplyLength(tile, x),
    // .isometric-position halves the elevation, so one level is two tiles
    elevation: multiplyLength(tile, z * 2),
  };
}
