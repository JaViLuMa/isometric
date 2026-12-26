import { getCorrectValue } from "../utils/get-correct-value";
import { getOutline } from "../utils/get-outline";
import type { Prism } from "../types/prism.types";

const SIDES_VARIABLE = `--isometric-prism-sides`;
const SIZE_VARIABLE = `--isometric-prism-size`;
const TOP_SIZE_VARIABLE = `--isometric-prism-top-size`;
const DEPTH_VARIABLE = `--isometric-prism-depth`;
const OUTLINE_VARIABLE = `--isometric-prism-outline`;

export function getPrismVariables({ sides, size, depth, topSize }: Prism) {
  return {
    [SIDES_VARIABLE]: sides.toString(),
    [SIZE_VARIABLE]: getCorrectValue(size),
    [TOP_SIZE_VARIABLE]: getCorrectValue(topSize ?? size),
    [DEPTH_VARIABLE]: getCorrectValue(depth),
    [OUTLINE_VARIABLE]: getOutline(sides),
  };
}
