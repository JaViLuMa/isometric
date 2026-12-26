const MIN_SIDES = 3;

/** The corners of a regular polygon, for `polygon()` in CSS. */
export function getOutline(sides: number) {
  if (!Number.isInteger(sides) || sides < MIN_SIDES) {
    throw new RangeError(
      `The number of sides has to be a whole number, ${MIN_SIDES} or more. Received: ${sides}`,
    );
  }

  const corners = Array.from({ length: sides }, (_, index) => {
    const angle = ((index + 0.5) * 2 * Math.PI) / sides;

    const x = 50 - 50 * Math.sin(angle);
    const y = 50 + 50 * Math.cos(angle);

    return `${x.toFixed(3)}% ${y.toFixed(3)}%`;
  });

  return corners.join(", ");
}
