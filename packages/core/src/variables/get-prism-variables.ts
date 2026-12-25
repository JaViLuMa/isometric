import { getCorrectValue } from "../utils/get-correct-value";
import type { Prism } from "../types/prism.types";

const SIDES_VARIABLE = `--isometric-prism-sides`;
const SIZE_VARIABLE = `--isometric-prism-size`;
const TOP_SIZE_VARIABLE = `--isometric-prism-top-size`;
const DEPTH_VARIABLE = `--isometric-prism-depth`;
const OUTLINE_VARIABLE = `--isometric-prism-outline`;

const MIN_SIDES = 3;

function getOutline(sides: number) {
  const corners = Array.from({ length: sides }, (_, index) => {
    const angle = ((index + 0.5) * 2 * Math.PI) / sides;

    const x = 50 - 50 * Math.sin(angle);
    const y = 50 + 50 * Math.cos(angle);

    return `${x.toFixed(3)}% ${y.toFixed(3)}%`;
  });

  return corners.join(", ");
}

export function getPrismVariables({ sides, size, depth, topSize }: Prism) {
  if (!Number.isInteger(sides) || sides < MIN_SIDES) {
    throw new RangeError(
      `A prism needs a whole number of sides, ${MIN_SIDES} or more. Received: ${sides}`,
    );
  }

  return {
    [SIDES_VARIABLE]: sides.toString(),
    [SIZE_VARIABLE]: getCorrectValue(size),
    [TOP_SIZE_VARIABLE]: getCorrectValue(topSize ?? size),
    [DEPTH_VARIABLE]: getCorrectValue(depth),
    [OUTLINE_VARIABLE]: getOutline(sides),
  };
}
