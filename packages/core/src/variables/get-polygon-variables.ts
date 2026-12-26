import { getOutline } from "../utils/get-outline";
import { getSizeVariables } from "./get-size-variables";
import type { Polygon } from "../types/polygon.types";

const SIDES_VARIABLE = `--isometric-polygon-sides`;
const OUTLINE_VARIABLE = `--isometric-polygon-outline`;

export function getPolygonVariables({ sides, size }: Polygon) {
  return {
    ...getSizeVariables(size, "plane"),
    [SIDES_VARIABLE]: sides.toString(),
    [OUTLINE_VARIABLE]: getOutline(sides),
  };
}
